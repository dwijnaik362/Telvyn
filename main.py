import json
from datetime import datetime
from typing import List, Dict, Any
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr

from database import engine, Base, SessionLocal, get_db
from models import ProductDB, ReviewDB, OrderDB

# Initialize DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="TELVYN Registry API", version="1.0.0")

# Setup CORS for local HTML file fetching
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- PYDANTIC VALIDATION SCHEMAS ---
class ReviewCreate(BaseModel):
    name: str
    rating: int
    comment: str

class CartItemSchema(BaseModel):
    id: str
    name: str
    price: float
    quantity: int
    isCustom: bool
    specsSummary: str = ""

class OrderCreate(BaseModel):
    client_name: str
    client_email: EmailStr
    address: str
    city: str
    postal_code: str
    country: str
    items: List[CartItemSchema]
    total_price: float

# --- DEFAULT SEED DATA ---
DEFAULT_SEED_PRODUCTS = [
  {
    "id": "kb-001",
    "name": "Stealth Mechanical Keyboard",
    "category": "keyboards",
    "price": 349.00,
    "rating": 4.9,
    "desc": "A decibel-neutral 65% mechanical keyboard designed to keep your workspace silent and focused.",
    "details": "Crafted for deep focus, the Stealth Keyboard is engineered with layered acoustic dampening, custom silent linear switches, and a hand-calibrated sound profile under 15 decibels. It features a heavy case that stays anchored on your desk, and keycaps that feel soft under the fingers with zero rattle. Truly a masterpiece of silent execution.",
    "image": "assets/keyboard.png",
    "specs": {
      "Case Material": "CNC-Milled Space Grade Aluminum",
      "Switch Type": "Bespoke Silent Linear Black",
      "Acoustics Profile": "Decibel Neutral (< 15 dB)",
      "Keys & Layout": "65% Compact Layout (67 Keys)",
      "Stabilizers": "Hand-lubricated Screw-In stabilizers",
      "Connectivity": "Detachable Braided USB-C to USB-A"
    },
    "reviews": [
      { "name": "Julian V.", "rating": 5, "comment": "Absolutely silent. My workspace feels like a library now. The key feel is extremely luxurious.", "date": "July 12, 2026" },
      { "name": "Clara S.", "rating": 5, "comment": "I write for 8 hours a day, and this has saved my focus. Best keyboard I have ever laid fingers on.", "date": "June 28, 2026" },
      { "name": "Marcus H.", "rating": 4, "comment": "Exceptional build quality. Quite heavy but that is what makes it feel so premium. Worth every dollar.", "date": "May 15, 2026" }
    ]
  },
  {
    "id": "blade-002",
    "name": "Whisper Chef Knife",
    "category": "cutlery",
    "price": 279.00,
    "rating": 4.8,
    "desc": "Hand-forged 67-layer Damascus steel blade fitted with a stabilized bog oak handle.",
    "details": "Forged in absolute concentration, this chef knife combines a super-hard VG-10 steel core with 66 layers of folded Damascus steel. The stabilized bog oak handle is capped with copper fittings. It slices through food with silent fluid grace, maintaining its razor edge through months of culinary creation.",
    "image": "assets/knife.png",
    "specs": {
      "Blade Material": "67-Layer Folded Damascus Steel",
      "Core Steel": "Ultra-hard VG-10 Core",
      "Handle Accent": "Stabilized ancient bog oak & copper collar",
      "Blade Length": "8 Inches (Standard Chef)",
      "Hardness Rating": "60-62 HRC (Rockwell)",
      "Balance point": "Centered on bolster for pinch grip"
    },
    "reviews": [
      { "name": "Chef Thomas", "rating": 5, "comment": "Balance is impeccable. It glides through raw root vegetables like butter. A work of art.", "date": "July 20, 2026" },
      { "name": "Helena B.", "rating": 4, "comment": "The Damascus pattern is gorgeous, almost looks liquid. Edge retention is superb.", "date": "July 02, 2026" }
    ]
  },
  {
    "id": "phones-003",
    "name": "Void Planar Headphones",
    "category": "audio",
    "price": 699.00,
    "rating": 4.9,
    "desc": "High-fidelity open-back headphones utilizing ultra-thin planar magnetic drivers for pure silent-background audio.",
    "details": "The Void headphones provide a black-background soundstage where the music rises out of absolute silence. Utilizing a 96mm planar magnetic transducer, they deliver extremely fast transient response, tight sub-bass, and crystal-clear high frequencies without fatigue. Fitted with breathable memory foam and sheepskin cushions for long sessions.",
    "image": "assets/headphones.png",
    "specs": {
      "Driver Type": "96mm Ultra-Thin Planar Magnetic",
      "Acoustic Style": "Open-Back Reference Design",
      "Frequency Response": "6Hz - 50,000Hz",
      "Impedance": "32 Ohms",
      "Earpad Material": "Perforated Sheepskin & Memory Foam",
      "Chassis Metal": "Brushed aircraft-grade steel band"
    },
    "reviews": [
      { "name": "Ethan L.", "rating": 5, "comment": "The soundstage is massive. You can hear every instrument positioning in space. Zero background noise.", "date": "July 18, 2026" },
      { "name": "Aria M.", "rating": 5, "comment": "Comfort is outstanding. Even with the planar magnets, they feel lightweight on the head. Masterful tuning.", "date": "June 11, 2026" }
    ]
  },
  {
    "id": "time-004",
    "name": "Silent Chrono Timepiece",
    "category": "timepieces",
    "price": 1250.00,
    "rating": 4.7,
    "desc": "A brushed dark titanium mechanical chronograph with a custom silent sweep second hand.",
    "details": "A tribute to silence, this automatic mechanical watch replaces the traditional audible tick with a high-frequency silent sweep second hand. Encased in bead-blasted dark titanium, it features a sapphire exhibition back showing the intricate micro-rotor. Limited registry item.",
    "image": "assets/watch.png",
    "specs": {
      "Movement": "Caliber TS-1 Silent Automatic Sweep",
      "Case Metal": "Sandblasted Dark Grade 5 Titanium",
      "Lens Crystal": "Sapphire Crystal with Dual Anti-Reflective coating",
      "Power Reserve": "42 Hours fully wound",
      "Water Resistance": "5 ATM (50 Meters / 165 Feet)",
      "Band Material": "Fluorocarbon vulcanized silent rubber"
    },
    "reviews": [
      { "name": "Adrian P.", "rating": 5, "comment": "An engineer's dream. Watch is totally silent, and the swept hand is smooth as silk. Very stealthy.", "date": "July 15, 2026" },
      { "name": "Viktor K.", "rating": 4, "comment": "Titanium feels so light. Very comfortable. The glass back showing the mechanical movements is beautiful.", "date": "May 29, 2026" }
    ]
  },
  {
    "id": "bag-005",
    "name": "Onyx Leather Keeper Bag",
    "category": "leather",
    "price": 450.00,
    "rating": 4.8,
    "desc": "A hand-stitched full-grain black leather travel bag with dark forged steel hardware.",
    "details": "The Onyx Keeper is crafted from select oil-tanned full-grain leather that will develop a rich personalized patina over decades. Every seam is double-hand-stitched with waxed linen thread. Solid forged steel hardware is coated in a matte black rust-resistant finish. Perfect for quiet weekend escapes.",
    "image": "assets/bag.png",
    "specs": {
      "Leather Type": "Full-Grain Italian Calfskin Leather",
      "Hardware": "Bespoke Forged Carbon Steel, Matte Black",
      "Stitching": "Hand-waxed heavy linen threads",
      "Volume Space": "40 Liters (Cabin Carry-On Approved)",
      "Pockets": "1 main compartment, 2 internal slots, 1 zippered pocket",
      "Weight": "1.8 kg empty"
    },
    "reviews": [
      { "name": "Sophia R.", "rating": 5, "comment": "Stitching is flawless. You can smell the premium quality. Big enough for a 4-day trip.", "date": "July 22, 2026" },
      { "name": "Lucas D.", "rating": 4, "comment": "Extremely heavy duty. The hardware is solid. I expect this to last the rest of my life.", "date": "June 05, 2026" }
    ]
  },
  {
    "id": "mouse-006",
    "name": "Stealth Silent Mouse",
    "category": "gear",
    "price": 189.00,
    "rating": 4.8,
    "desc": "A silent mechanical mouse with magnesium alloy frame and carbon fiber grips.",
    "details": "Featuring zero-acoustic mechanical switch actuators, the Stealth Silent Mouse gives you click tactile response without the distracting high-frequency noise. The lightweight magnesium alloy chassis keeps your movements fast and ergonomic, supported by high-grade PTFE gliding feet.",
    "image": "assets/mouse.png",
    "specs": {
      "Case Structure": "CNC Magnesium Alloy Frame",
      "Switches": "Zero-Acoustic Muted Microswitches",
      "Sensor DPI": "800 - 16,000 Adjustable Optical Sensor",
      "Battery Lifetime": "USB-C Rechargeable (Up to 80 Hours)",
      "Grip Material": "Hand-laid Carbon Fiber Side Panels"
    },
    "reviews": [
      { "name": "Valerie P.", "rating": 5, "comment": "Completely clickless but feels crisp! Incredible design.", "date": "July 19, 2026" },
      { "name": "Damian O.", "rating": 4, "comment": "Looks like a work of art on my desk. Ergonomics are solid.", "date": "July 08, 2026" }
    ]
  },
  {
    "id": "panel-007",
    "name": "Acoustic Sanctuary Panel",
    "category": "acoustics",
    "price": 120.00,
    "rating": 4.9,
    "desc": "Basalt wool acoustic sound absorbing wall panels wrapped in raw organic linen.",
    "details": "Designed to absorb noise reflections and create a quiet soundstage in any room. The Sanctuary Panel uses non-toxic volcanic basalt wool encased in a solid wood frame and wrapped in tight, rough-hewn organic Belgian linen. Installs easily with custom alignment hooks.",
    "image": "assets/panel.png",
    "specs": {
      "Core material": "High-density Volcanic Basalt Wool",
      "Cover fabric": "Raw Belgian Organic Linen",
      "Frame structure": "Hidden Solid Birch Support Frame",
      "Dimensions": "24 x 36 x 2 Inches",
      "Absorption rating": "NRC 0.95 (Noise Reduction Coefficient)",
      "Mounts included": "Z-Clip flush wall hooks"
    },
    "reviews": [
      { "name": "SoundGuy9", "rating": 5, "comment": "Killed the echo in my recording corner instantly. The linen looks extremely clean.", "date": "July 21, 2026" },
      { "name": "Sarah W.", "rating": 5, "comment": "Much more beautiful than ugly foam. Adds a nice neutral design to my walls.", "date": "June 30, 2026" }
    ]
  },
  {
    "id": "pencil-008",
    "name": "Titanium Artisan Pencil",
    "category": "writing",
    "price": 145.00,
    "rating": 4.6,
    "desc": "A heavy machined titanium mechanical writing pencil with a silent click clutch.",
    "details": "Precision-turned from a single block of Grade 5 titanium, this artisan writing instrument is balanced for long sketches or journal notes. It utilizes a custom internal brass clutch that advances lead silently and securely. Finished with a sandblasted non-slip micro-texture grip.",
    "image": "assets/pencil.png",
    "specs": {
      "Body Material": "Grade 5 Aerospace Machined Titanium",
      "Internal Clutch": "Bespoke Silent Lead Advancement mechanism",
      "Lead Size Support": "0.5mm or 0.7mm compatible",
      "Finish grip": "Matte sandblasted micro-texture",
      "Total Weight": "32g (balanced middle weight)"
    },
    "reviews": [
      { "name": "David E.", "rating": 4, "comment": "Solid heft, very comfortable. The lead click is practically inaudible.", "date": "July 14, 2026" },
      { "name": "Mila T.", "rating": 5, "comment": "I sketch constantly. The balance point is perfect. A lifetime companion.", "date": "June 25, 2026" }
    ]
  }
]

@app.on_event("startup")
def seed_database():
    db = SessionLocal()
    try:
        if db.query(ProductDB).count() == 0:
            for seed in DEFAULT_SEED_PRODUCTS:
                prod = ProductDB(
                    id=seed["id"],
                    name=seed["name"],
                    category=seed["category"],
                    price=seed["price"],
                    rating=seed["rating"],
                    desc=seed["desc"],
                    details=seed["details"],
                    image=seed["image"],
                    specs_json=json.dumps(seed["specs"])
                )
                db.add(prod)
                db.commit()
                
                # Seed default reviews
                for rev_seed in seed["reviews"]:
                    rev = ReviewDB(
                        product_id=seed["id"],
                        name=rev_seed["name"],
                        rating=rev_seed["rating"],
                        comment=rev_seed["comment"],
                        date=rev_seed["date"]
                    )
                    db.add(rev)
                db.commit()
    finally:
        db.close()

# --- REST ENDPOINTS ---

@app.get("/api/products", response_model=List[Dict[str, Any]])
def get_products(db: Session = Depends(get_db)):
    products_db = db.query(ProductDB).all()
    results = []
    for p in products_db:
        # Load and parse reviews
        reviews = []
        for r in p.reviews:
            reviews.append({
                "name": r.name,
                "rating": r.rating,
                "comment": r.comment,
                "date": r.date
            })
            
        results.append({
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "rating": p.rating,
            "desc": p.desc,
            "details": p.details,
            "image": p.image,
            "specs": json.loads(p.specs_json),
            "reviews": reviews
        })
    return results

@app.post("/api/products/{product_id}/reviews")
def create_review(product_id: str, review_in: ReviewCreate, db: Session = Depends(get_db)):
    product = db.query(ProductDB).filter(ProductDB.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Artifact product not found in registry")
    
    today = datetime.now()
    month_names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    formatted_date = f"{month_names[today.month - 1]} {str(today.day).zfill(2)}, {today.year}"
    
    new_rev = ReviewDB(
        product_id=product_id,
        name=review_in.name,
        rating=review_in.rating,
        comment=review_in.comment,
        date=formatted_date
    )
    db.add(new_rev)
    db.commit()
    
    # Recalculate average rating for the product
    all_reviews = db.query(ReviewDB).filter(ReviewDB.product_id == product_id).all()
    if all_reviews:
        total_rating = sum(r.rating for r in all_reviews)
        product.rating = round(total_rating / len(all_reviews), 2)
        db.commit()
        
    return {
        "name": new_rev.name,
        "rating": new_rev.rating,
        "comment": new_rev.comment,
        "date": new_rev.date,
        "new_avg_rating": product.rating
    }

@app.post("/api/orders")
def create_order(order_in: OrderCreate, db: Session = Depends(get_db)):
    receipt_id = "T-" + str(int(datetime.timestamp(datetime.now())))[-7:]
    
    # Convert CartItemSchema to plain dictionary list
    items_list = []
    for item in order_in.items:
        items_list.append({
            "id": item.id,
            "name": item.name,
            "price": item.price,
            "quantity": item.quantity,
            "isCustom": item.isCustom,
            "specsSummary": item.specsSummary
        })
        
    today = datetime.now()
    month_names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    formatted_date = f"{month_names[today.month - 1]} {today.day}, {today.year}"

    new_order = OrderDB(
        id=receipt_id,
        client_name=order_in.client_name,
        client_email=order_in.client_email,
        address=order_in.address,
        city=order_in.city,
        postal_code=order_in.postal_code,
        country=order_in.country,
        items_json=json.dumps(items_list),
        total_price=order_in.total_price,
        date=formatted_date
    )
    db.add(new_order)
    db.commit()
    
    return {
        "id": new_order.id,
        "client_name": new_order.client_name,
        "address": f"{new_order.address}, {new_order.city}",
        "total_price": new_order.total_price,
        "date": new_order.date,
        "items": items_list
    }

@app.get("/api/orders/{order_id}")
def get_order(order_id: str, db: Session = Depends(get_db)):
    order = db.query(OrderDB).filter(OrderDB.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found in Registry records")
    return {
        "id": order.id,
        "client_name": order.client_name,
        "address": f"{order.address}, {order.city}",
        "total_price": order.total_price,
        "date": order.date,
        "items": json.loads(order.items_json)
    }

# Local Server Entry
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)
