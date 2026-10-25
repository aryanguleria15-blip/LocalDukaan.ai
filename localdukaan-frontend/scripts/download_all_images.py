import os
import re
import urllib.request
import urllib.parse

CATEGORIES_PRODUCTS = {
    "grocery": [
        "Fresh Milk", "Brown Bread", "Apple", "Eggs 12 Pack", "Aashirvaad Whole Wheat Atta",
        "Fortune Sunflower Oil", "Tata Salt", "India Gate Basmati Rice", "Tata Tea Gold", "Maggi Masala Noodles",
        "Britannia Good Day Biscuits", "Kellogg's Corn Flakes", "Organic Toor Dal", "Fortune Chana Dal", "Surf Excel Detergent",
        "Vim Dishwash Bar", "Colgate Strong Teeth", "Tissue Paper Roll", "Fortune Sugar", "Classic Peanut Butter"
    ],
    "food": [
        "Margherita Pizza", "Veg Burger", "White Sauce Pasta", "Garlic Bread", "Paneer Tikka Pizza",
        "Classic Veg Sandwich", "Tandoori Paneer Wrap", "Masala Fries", "Hakka Noodles", "Veg Manchurian",
        "Butter Chicken Bowl", "Dal Makhani Meal", "Chicken Biryani", "Masala Dosa", "Chole Bhature",
        "Farmhouse Salad", "Cold Coffee", "Mango Smoothie", "Chocolate Brownie", "Gulab Jamun"
    ],
    "electronics": [
        "Wireless Earbuds", "Bluetooth Speaker", "Fast Charging Adapter", "USB-C Cable", "Smart LED Bulb",
        "Power Bank 10000mAh", "Wireless Mouse", "Mechanical Keyboard", "Laptop Stand", "Smart Watch",
        "HD Webcam", "Noise Cancelling Headphones", "Wi-Fi Router", "External SSD 1TB", "Portable Projector",
        "Phone Tripod", "Fitness Band", "Electric Kettle", "Air Fryer", "Robot Vacuum"
    ],
    "fashion": [
        "Cotton Crew Neck T-Shirt", "Slim Fit Denim Jeans", "Linen Casual Shirt", "Printed Kurta", "Everyday Leggings",
        "Canvas Sneakers", "Leather Wallet", "Classic Tote Bag", "Silk Scarf", "Cotton Socks Set",
        "Zip Hoodie", "Summer Midi Dress", "Formal Blazer", "Running Shoes", "Crossbody Bag",
        "Polo T-Shirt", "Chino Trousers", "Knitted Cardigan", "Baseball Cap", "Cotton Pyjama Set"
    ],
    "pharmacy": [
        "Paracetamol 500mg Tablets", "Digital Thermometer", "Vitamin C Tablets", "Antiseptic Liquid", "First Aid Bandages",
        "ORS Hydration Sachets", "Cough Relief Syrup", "Pain Relief Spray", "Hand Sanitizer", "N95 Face Masks",
        "Multivitamin Capsules", "Blood Pressure Monitor", "Glucometer Test Strips", "Calcium Tablets", "Cold Relief Tablets",
        "Herbal Immunity Kadha", "Steam Inhaler", "Hot Water Bag", "Cotton Swabs", "Electrolyte Drink"
    ],
    "beauty": [
        "Vitamin C Face Serum", "Gentle Face Cleanser", "Sunscreen SPF 50", "Matte Lipstick", "Hydrating Body Lotion",
        "Argan Hair Oil", "Keratin Shampoo", "Nail Paint Set", "Rose Water Toner", "Aloe Vera Gel",
        "Makeup Remover", "BB Cream", "Kajal Pencil", "Perfume Mist", "Clay Face Mask",
        "Hair Conditioner", "Bath Salt Jar", "Beard Grooming Kit", "Sheet Mask Pack", "Lip Balm Duo"
    ],
    "home-kitchen": [
        "Non Stick Frying Pan", "Stainless Steel Water Bottle", "Bamboo Cutting Board", "Glass Storage Jar Set", "Silicone Spatula Set",
        "Microfiber Cleaning Cloth", "Ceramic Dinner Plate", "Pressure Cooker 3L", "Kitchen Knife Set", "Dish Drying Rack",
        "Cotton Bed Sheet", "Scented Candle", "Laundry Basket", "Wall Clock", "Vacuum Flask",
        "Food Storage Containers", "Bathroom Towel Set", "Table Runner", "Floor Cleaning Mop", "Spice Box Organizer"
    ],
    "furniture": [
        "Ergonomic Study Chair", "Solid Wood Coffee Table", "Queen Size Bed Frame", "Three Door Wardrobe", "Compact Bookshelf",
        "Fabric Lounge Chair", "Dining Table Set", "Bedside Table", "Office Desk", "Shoe Storage Cabinet",
        "Floor Lamp", "Wall Mounted Shelf", "Foldable Dining Chair", "TV Console Unit", "Storage Ottoman",
        "Bar Stool", "Dressing Table", "Kids Study Table", "Patio Chair", "Memory Foam Mattress"
    ],
    "books": [
        "Atomic Habits", "The Psychology of Money", "Ikigai", "The Alchemist", "Deep Work",
        "Wings of Fire", "Malgudi Days", "The White Tiger", "Sapiens", "The Midnight Library",
        "Think Like a Monk", "Rich Dad Poor Dad", "Indian Polity", "Oxford English Dictionary", "The Story of Art",
        "A Brief History of Time", "Harry Potter and the Philosopher's Stone", "The Kite Runner", "Chanakya Neeti", "The Book Thief"
    ],
    "sports": [
        "Yoga Mat", "Cricket Bat", "Football Size 5", "Badminton Racket", "Resistance Band Set",
        "Stainless Steel Sipper", "Skipping Rope", "Cycling Helmet", "Running Cap", "Gym Gloves",
        "Tennis Ball Pack", "Basketball", "Foam Roller", "Protein Shaker", "Sports Towel",
        "Knee Support Sleeve", "Swimming Goggles", "Table Tennis Paddle", "Hiking Backpack", "Adjustable Dumbbell"
    ],
    "stationery": [
        "A5 Ruled Notebook", "Gel Pen Set", "Wooden Pencil Pack", "Highlighter Set", "Hardcover Diary",
        "Sticky Notes Pad", "Desk Organizer", "Scientific Calculator", "Geometry Box", "Watercolour Paint Set",
        "Sketchbook", "Whiteboard Marker Set", "Binder Clips Pack", "Document Folder", "Glue Stick",
        "Correction Tape", "Ballpoint Pen Pack", "Craft Paper Sheets", "Stapler with Pins", "Desk Calendar"
    ],
    "bakery": [
        "Sourdough Loaf", "Butter Croissant", "Chocolate Muffin", "Whole Wheat Cookies", "Red Velvet Cupcake",
        "Cheese Garlic Bun", "Banana Walnut Cake", "Blueberry Danish", "Multigrain Bread", "Cinnamon Roll",
        "Eggless Brownie", "Vanilla Tea Cake", "Pita Bread Pack", "Almond Biscotti", "Chocolate Donut",
        "Fruit Tart", "Classic Bagel", "Ragi Cookies", "Lemon Pound Cake", "Masala Puff"
    ],
    "flowers": [
        "Red Rose Bouquet", "Sunflower Bunch", "White Lily Arrangement", "Orchid Stem Vase", "Mixed Gerbera Bouquet",
        "Pink Carnation Bunch", "Lavender Dried Bouquet", "Jasmine String", "Marigold Garland", "Tulip Gift Wrap",
        "Baby's Breath Bunch", "Peony Arrangement", "Succulent Planter", "Indoor Peace Lily", "Money Plant Pot",
        "Ceramic Flower Vase", "Rose Petal Box", "Seasonal Wildflower Bunch", "Hydrangea Bouquet", "Floral Gift Hamper"
    ],
    "pet-supplies": [
        "Adult Dog Food", "Cat Litter Bag", "Pet Shampoo", "Chew Toy Bone", "Adjustable Pet Collar",
        "Dog Treat Biscuits", "Cat Scratching Pad", "Pet Travel Bowl", "Bird Seed Mix", "Aquarium Fish Food",
        "Pet Nail Clipper", "Dog Leash", "Catnip Toy", "Puppy Training Pads", "Pet Grooming Brush",
        "Flea Control Spray", "Pet Bed Cushion", "Hamster Food Mix", "Pet Dental Chews", "Reflective Harness"
    ],
    "hardware": [
        "Claw Hammer", "Adjustable Wrench", "Screwdriver Set", "Measuring Tape 5m", "Wall Hook Pack",
        "LED Torch", "Drill Bit Set", "Extension Board", "PVC Insulation Tape", "Wood Screws Pack",
        "Padlock with Keys", "Garden Pruning Shears", "Paint Brush Set", "Utility Knife", "Door Handle Set",
        "Steel Nails Box", "Super Glue Tube", "Wire Cutter", "Waterproof Sealant", "Tool Storage Box"
    ],
    "gifts": [
        "Personalised Photo Frame", "Artisan Chocolate Box", "Scented Candle Gift Set", "Leather Journal", "Coffee Hamper",
        "Ceramic Mug Set", "Indoor Plant Gift", "Handmade Soap Box", "Silk Scarf Gift Wrap", "Gourmet Snack Basket",
        "Wooden Keepsake Box", "Festival Diyas Set", "Miniature Desk Plant", "Birthday Balloon Kit", "Custom Name Keychain",
        "Tea Lover Gift Box", "Wellness Gift Hamper", "Handcrafted Coaster Set", "Puzzle Gift Box", "Celebration Card Pack"
    ],
    "dairy": [
        "Full Cream Milk", "Greek Yogurt Cup", "Salted Butter", "Paneer Block", "Cheddar Cheese Slices",
        "Farm Fresh Curd", "Buttermilk Bottle", "Mozzarella Cheese", "Vanilla Ice Cream Tub", "Fresh Cream Pack",
        "Ghee Jar", "Flavoured Yogurt", "Probiotic Lassi", "Cottage Cheese", "Chocolate Milkshake",
        "Masala Chaach", "Whipping Cream", "Cheese Spread", "Kulfi Pack", "Skimmed Milk"
    ],
    "fruits-vegetables": [
        "Kashmiri Apples", "Cavendish Bananas", "Alphonso Mangoes", "Seedless Grapes", "Pomegranate",
        "Fresh Spinach", "Vine Tomatoes", "English Cucumber", "Baby Potatoes", "Red Onions",
        "Green Capsicum", "Broccoli Florets", "Avocado", "Sweet Corn", "Carrots",
        "Cauliflower", "Coriander Bunch", "Tender Coconut", "Button Mushrooms", "Lemons"
    ],
    "meat-seafood": [
        "Chicken Breast Fillet", "Chicken Curry Cut", "Mutton Curry Cut", "Freshwater Rohu Fish", "Basa Fillet",
        "Tiger Prawns", "Eggs Free Range", "Chicken Sausages", "Smoked Salmon", "Lamb Chops",
        "Fish Fingers", "Chicken Seekh Kebab", "Minced Chicken", "Mutton Keema", "Crab Meat",
        "Squid Rings", "Tandoori Chicken Wings", "Boneless Chicken Thigh", "Seafood Mix", "Marinated Fish Tikka"
    ],
    "shopping": [
        "Reusable Shopping Tote", "Travel Umbrella", "Stainless Steel Lunch Box", "Digital Kitchen Scale", "Wireless Doorbell",
        "Cotton Apron", "Travel Neck Pillow", "Waterproof Raincoat", "Rechargeable Torch", "Ceramic Planter",
        "Photo Album", "Luggage Organizer Set", "Shoe Care Kit", "Desk Fan", "Portable Blender",
        "Emergency Sewing Kit", "Car Phone Holder", "Laundry Detergent Pods", "Reusable Straw Set", "Mosquito Repellent"
    ],
    "services": [
        "Home Deep Cleaning", "Laptop Repair Visit", "AC Maintenance Service", "Plumber Inspection", "Electrician Visit",
        "Salon at Home", "Pest Control Treatment", "Car Wash Service", "Appliance Installation", "Mobile Screen Repair",
        "Packers Consultation", "Photography Session", "Fitness Training Session", "Yoga Class Pass", "Document Printing Service",
        "Tailoring Alteration", "Carpenter Visit", "Geyser Repair", "Water Purifier Service", "Bike Service Appointment"
    ],
    "ride": [
        "Economy City Ride", "Premium Sedan Ride", "Airport Drop Ride", "Airport Pickup Ride", "Outstation Cab Booking",
        "Hourly Rental Ride", "Women Safety Ride", "Late Night Ride", "Electric Scooter Ride", "Bike Taxi Ride",
        "Shared Ride Seat", "Wheelchair Accessible Ride", "Pet Friendly Ride", "Corporate Commute Ride", "Railway Station Transfer",
        "Wedding Guest Shuttle", "Intercity Ride", "School Pickup Ride", "Weekend Getaway Ride", "Driver On Demand"
    ],
    "parcel": [
        "Same Day Document Delivery", "Express Small Parcel", "Fragile Item Delivery", "Grocery Parcel Delivery", "Medicine Drop Service",
        "Birthday Gift Delivery", "Office Courier Pickup", "Intercity Parcel Booking", "Return Parcel Collection", "Large Box Delivery",
        "Laptop Safe Delivery", "Cake Delivery Service", "Flower Delivery Service", "Clothing Return Pickup", "Marketplace Seller Parcel",
        "Legal Document Courier", "Bike Parcel Delivery", "Scheduled Parcel Drop", "Cashless COD Parcel", "Temperature Safe Parcel"
    ],
    "home-services": [
        "Bathroom Deep Cleaning", "Kitchen Deep Cleaning", "Sofa Shampooing", "Mattress Cleaning", "Full Home Sanitisation",
        "AC Installation", "Ceiling Fan Repair", "Tap Leakage Repair", "Wall Painting Consultation", "Carpenter Furniture Repair",
        "Washing Machine Repair", "Refrigerator Repair", "Microwave Repair", "RO Water Purifier Repair", "Gas Stove Service",
        "Balcony Gardening Help", "Curtain Installation", "Pest Control Visit", "Home Appliance Checkup", "Move In Cleaning"
    ]
}

def slugify(text):
    text = text.lower()
    text = re.sub(r'&', 'and', text)
    text = re.sub(r'[^a-z0-9]+', '-', text)
    return text.strip('-')

PRODUCT_PHOTOS = {
    # BEAUTY
    "beauty/vitamin-c-face-serum": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=80",
    "beauty/gentle-face-cleanser": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80",
    "beauty/sunscreen-spf-50": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=80",
    "beauty/matte-lipstick": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80",
    "beauty/hydrating-body-lotion": "https://images.unsplash.com/photo-1608248597263-00079e960b13?w=600&auto=format&fit=crop&q=80",
    "beauty/argan-hair-oil": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&auto=format&fit=crop&q=80",
    "beauty/keratin-shampoo": "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format&fit=crop&q=80",
    "beauty/nail-paint-set": "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&auto=format&fit=crop&q=80",
    "beauty/rose-water-toner": "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&auto=format&fit=crop&q=80",
    "beauty/aloe-vera-gel": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
    "beauty/makeup-remover": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",
    "beauty/bb-cream": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&auto=format&fit=crop&q=80",
    "beauty/kajal-pencil": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=80",
    "beauty/perfume-mist": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&auto=format&fit=crop&q=80",
    "beauty/clay-face-mask": "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=600&auto=format&fit=crop&q=80",
    "beauty/hair-conditioner": "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&auto=format&fit=crop&q=80",
    "beauty/bath-salt-jar": "https://images.unsplash.com/photo-1607006482172-3ba98935c128?w=600&auto=format&fit=crop&q=80",
    "beauty/beard-grooming-kit": "https://images.unsplash.com/photo-1621607512214-68297480165e?w=600&auto=format&fit=crop&q=80",
    "beauty/sheet-mask-pack": "https://images.unsplash.com/photo-1512290900673-70020f929b35?w=600&auto=format&fit=crop&q=80",
    "beauty/lip-balm-duo": "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&auto=format&fit=crop&q=80",

    # HOME-KITCHEN
    "home-kitchen/non-stick-frying-pan": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/stainless-steel-water-bottle": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/bamboo-cutting-board": "https://images.unsplash.com/photo-1590794056226-77ef3a6c474e?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/glass-storage-jar-set": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/silicone-spatula-set": "https://images.unsplash.com/photo-1590794056226-77ef3a6c474e?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/microfiber-cleaning-cloth": "https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/ceramic-dinner-plate": "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/pressure-cooker-3l": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/kitchen-knife-set": "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/dish-drying-rack": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/cotton-bed-sheet": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/scented-candle": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/laundry-basket": "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/wall-clock": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/vacuum-flask": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/food-storage-containers": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/bathroom-towel-set": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/table-runner": "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/floor-cleaning-mop": "https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=600&auto=format&fit=crop&q=80",
    "home-kitchen/spice-box-organizer": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80",

    # FURNITURE
    "furniture/ergonomic-study-chair": "https://images.unsplash.com/photo-1580481072645-022f9a6d8310?w=600&auto=format&fit=crop&q=80",
    "furniture/solid-wood-coffee-table": "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&auto=format&fit=crop&q=80",
    "furniture/queen-size-bed-frame": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop&q=80",
    "furniture/three-door-wardrobe": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
    "furniture/compact-bookshelf": "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&auto=format&fit=crop&q=80",
    "furniture/fabric-lounge-chair": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&auto=format&fit=crop&q=80",
    "furniture/dining-table-set": "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=80",
    "furniture/bedside-table": "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=600&auto=format&fit=crop&q=80",
    "furniture/office-desk": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80",
    "furniture/shoe-storage-cabinet": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
    "furniture/floor-lamp": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
    "furniture/wall-mounted-shelf": "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&auto=format&fit=crop&q=80",
    "furniture/foldable-dining-chair": "https://images.unsplash.com/photo-1503602642458-232111445657?w=600&auto=format&fit=crop&q=80",
    "furniture/tv-console-unit": "https://images.unsplash.com/photo-1601760562234-9814eea6663a?w=600&auto=format&fit=crop&q=80",
    "furniture/storage-ottoman": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
    "furniture/bar-stool": "https://images.unsplash.com/photo-1503602642458-232111445657?w=600&auto=format&fit=crop&q=80",
    "furniture/dressing-table": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80",
    "furniture/kids-study-table": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80",
    "furniture/patio-chair": "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=600&auto=format&fit=crop&q=80",
    "furniture/memory-foam-mattress": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=80",

    # BOOKS
    "books/atomic-habits": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "books/the-psychology-of-money": "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600&auto=format&fit=crop&q=80",
    "books/ikigai": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80",
    "books/the-alchemist": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "books/deep-work": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80",
    "books/wings-of-fire": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80",
    "books/malgudi-days": "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&auto=format&fit=crop&q=80",
    "books/the-white-tiger": "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&auto=format&fit=crop&q=80",
    "books/sapiens": "https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=600&auto=format&fit=crop&q=80",
    "books/the-midnight-library": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80",
    "books/think-like-a-monk": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "books/rich-dad-poor-dad": "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600&auto=format&fit=crop&q=80",
    "books/indian-polity": "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80",
    "books/oxford-english-dictionary": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80",
    "books/the-story-of-art": "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&auto=format&fit=crop&q=80",
    "books/a-brief-history-of-time": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80",
    "books/harry-potter-and-the-philosopher-s-stone": "https://images.unsplash.com/photo-1626618012641-bfbca5a31239?w=600&auto=format&fit=crop&q=80",
    "books/the-kite-runner": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "books/chanakya-neeti": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80",
    "books/the-book-thief": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80",

    # SPORTS
    "sports/yoga-mat": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=80",
    "sports/cricket-bat": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80",
    "sports/football-size-5": "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=600&auto=format&fit=crop&q=80",
    "sports/badminton-racket": "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80",
    "sports/resistance-band-set": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&auto=format&fit=crop&q=80",
    "sports/stainless-steel-sipper": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
    "sports/skipping-rope": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80",
    "sports/cycling-helmet": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80",
    "sports/running-cap": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
    "sports/gym-gloves": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&auto=format&fit=crop&q=80",
    "sports/tennis-ball-pack": "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600&auto=format&fit=crop&q=80",
    "sports/basketball": "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&auto=format&fit=crop&q=80",
    "sports/foam-roller": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=80",
    "sports/protein-shaker": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&auto=format&fit=crop&q=80",
    "sports/sports-towel": "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&auto=format&fit=crop&q=80",
    "sports/knee-support-sleeve": "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80",
    "sports/swimming-goggles": "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&auto=format&fit=crop&q=80",
    "sports/table-tennis-paddle": "https://images.unsplash.com/photo-1534158914592-062992fbe900?w=600&auto=format&fit=crop&q=80",
    "sports/hiking-backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    "sports/adjustable-dumbbell": "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80",

    # STATIONERY
    "stationery/a5-ruled-notebook": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "stationery/gel-pen-set": "https://images.unsplash.com/photo-1585336261026-8f5786372966?w=600&auto=format&fit=crop&q=80",
    "stationery/wooden-pencil-pack": "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
    "stationery/highlighter-set": "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80",
    "stationery/hardcover-diary": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80",
    "stationery/sticky-notes-pad": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
    "stationery/desk-organizer": "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&auto=format&fit=crop&q=80",
    "stationery/scientific-calculator": "https://images.unsplash.com/photo-1611125832047-1d7ad1e8e488?w=600&auto=format&fit=crop&q=80",
    "stationery/geometry-box": "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80",
    "stationery/watercolour-paint-set": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=80",
    "stationery/sketchbook": "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
    "stationery/whiteboard-marker-set": "https://images.unsplash.com/photo-1585336261026-8f5786372966?w=600&auto=format&fit=crop&q=80",
    "stationery/binder-clips-pack": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
    "stationery/document-folder": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    "stationery/glue-stick": "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&auto=format&fit=crop&q=80",
    "stationery/correction-tape": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
    "stationery/ballpoint-pen-pack": "https://images.unsplash.com/photo-1585336261026-8f5786372966?w=600&auto=format&fit=crop&q=80",
    "stationery/craft-paper-sheets": "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
    "stationery/stapler-with-pins": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&auto=format&fit=crop&q=80",
    "stationery/desk-calendar": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80",

    # BAKERY
    "bakery/sourdough-loaf": "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=600&auto=format&fit=crop&q=80",
    "bakery/butter-croissant": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    "bakery/chocolate-muffin": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&auto=format&fit=crop&q=80",
    "bakery/whole-wheat-cookies": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80",
    "bakery/red-velvet-cupcake": "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&auto=format&fit=crop&q=80",
    "bakery/cheese-garlic-bun": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    "bakery/banana-walnut-cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    "bakery/blueberry-danish": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    "bakery/multigrain-bread": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    "bakery/cinnamon-roll": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    "bakery/eggless-brownie": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    "bakery/vanilla-tea-cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    "bakery/pita-bread-pack": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    "bakery/almond-biscotti": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80",
    "bakery/chocolate-donut": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80",
    "bakery/fruit-tart": "https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80",
    "bakery/classic-bagel": "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600&auto=format&fit=crop&q=80",
    "bakery/ragi-cookies": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop&q=80",
    "bakery/lemon-pound-cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    "bakery/masala-puff": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",

    # FLOWERS
    "flowers/red-rose-bouquet": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    "flowers/sunflower-bunch": "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&auto=format&fit=crop&q=80",
    "flowers/white-lily-arrangement": "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&auto=format&fit=crop&q=80",
    "flowers/orchid-stem-vase": "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600&auto=format&fit=crop&q=80",
    "flowers/mixed-gerbera-bouquet": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&auto=format&fit=crop&q=80",
    "flowers/pink-carnation-bunch": "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&auto=format&fit=crop&q=80",
    "flowers/lavender-dried-bouquet": "https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=600&auto=format&fit=crop&q=80",
    "flowers/jasmine-string": "https://images.unsplash.com/photo-1596073413225-300dd1d416c2?w=600&auto=format&fit=crop&q=80",
    "flowers/marigold-garland": "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=600&auto=format&fit=crop&q=80",
    "flowers/tulip-gift-wrap": "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&auto=format&fit=crop&q=80",
    "flowers/baby-s-breath-bunch": "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=600&auto=format&fit=crop&q=80",
    "flowers/peony-arrangement": "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&auto=format&fit=crop&q=80",
    "flowers/succulent-planter": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "flowers/indoor-peace-lily": "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=600&auto=format&fit=crop&q=80",
    "flowers/money-plant-pot": "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&auto=format&fit=crop&q=80",
    "flowers/ceramic-flower-vase": "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=600&auto=format&fit=crop&q=80",
    "flowers/rose-petal-box": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    "flowers/seasonal-wildflower-bunch": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&auto=format&fit=crop&q=80",
    "flowers/hydrangea-bouquet": "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&auto=format&fit=crop&q=80",
    "flowers/floral-gift-hamper": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",

    # PET SUPPLIES
    "pet-supplies/adult-dog-food": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/cat-litter-bag": "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-shampoo": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/chew-toy-bone": "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/adjustable-pet-collar": "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/dog-treat-biscuits": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/cat-scratching-pad": "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-travel-bowl": "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/bird-seed-mix": "https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/aquarium-fish-food": "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-nail-clipper": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/dog-leash": "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/catnip-toy": "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/puppy-training-pads": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-grooming-brush": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/flea-control-spray": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-bed-cushion": "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/hamster-food-mix": "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/pet-dental-chews": "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&auto=format&fit=crop&q=80",
    "pet-supplies/reflective-harness": "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&auto=format&fit=crop&q=80",

    # GIFTS
    "gifts/personalised-photo-frame": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    "gifts/artisan-chocolate-box": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop&q=80",
    "gifts/scented-candle-gift-set": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80",
    "gifts/leather-journal": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80",
    "gifts/coffee-hamper": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    "gifts/ceramic-mug-set": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    "gifts/indoor-plant-gift": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "gifts/handmade-soap-box": "https://images.unsplash.com/photo-1607006482172-3ba98935c128?w=600&auto=format&fit=crop&q=80",
    "gifts/silk-scarf-gift-wrap": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&auto=format&fit=crop&q=80",
    "gifts/gourmet-snack-basket": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",
    "gifts/wooden-keepsake-box": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",
    "gifts/festival-diyas-set": "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=600&auto=format&fit=crop&q=80",
    "gifts/miniature-desk-plant": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "gifts/birthday-balloon-kit": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop&q=80",
    "gifts/custom-name-keychain": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=80",
    "gifts/tea-lover-gift-box": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
    "gifts/wellness-gift-hamper": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",
    "gifts/handcrafted-coaster-set": "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600&auto=format&fit=crop&q=80",
    "gifts/puzzle-gift-box": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=80",
    "gifts/celebration-card-pack": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",

    # DAIRY
    "dairy/full-cream-milk": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/greek-yogurt-cup": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80",
    "dairy/salted-butter": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80",
    "dairy/paneer-block": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80",
    "dairy/cheddar-cheese-slices": "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&auto=format&fit=crop&q=80",
    "dairy/farm-fresh-curd": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80",
    "dairy/buttermilk-bottle": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/mozzarella-cheese": "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=600&auto=format&fit=crop&q=80",
    "dairy/vanilla-ice-cream-tub": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop&q=80",
    "dairy/fresh-cream-pack": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/ghee-jar": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80",
    "dairy/flavoured-yogurt": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80",
    "dairy/probiotic-lassi": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/cottage-cheese": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80",
    "dairy/chocolate-milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80",
    "dairy/masala-chaach": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/whipping-cream": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",
    "dairy/cheese-spread": "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&auto=format&fit=crop&q=80",
    "dairy/kulfi-pack": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
    "dairy/skimmed-milk": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80",

    # FRUITS-VEGETABLES
    "fruits-vegetables/kashmiri-apples": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/cavendish-bananas": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/alphonso-mangoes": "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/seedless-grapes": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/pomegranate": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/fresh-spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/vine-tomatoes": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/english-cucumber": "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/baby-potatoes": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/red-onions": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/green-capsicum": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/broccoli-florets": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/avocado": "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/sweet-corn": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/carrots": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/cauliflower": "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/coriander-bunch": "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/tender-coconut": "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/button-mushrooms": "https://images.unsplash.com/photo-1504470695779-75300268aa0e?w=600&auto=format&fit=crop&q=80",
    "fruits-vegetables/lemons": "https://images.unsplash.com/photo-1534531141161-e4ecc222a768?w=600&auto=format&fit=crop&q=80",

    # MEAT-SEAFOOD
    "meat-seafood/chicken-breast-fillet": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/chicken-curry-cut": "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/mutton-curry-cut": "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/freshwater-rohu-fish": "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/basa-fillet": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/tiger-prawns": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/eggs-free-range": "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/chicken-sausages": "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/smoked-salmon": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/lamb-chops": "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/fish-fingers": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/chicken-seekh-kebab": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/minced-chicken": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/mutton-keema": "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/crab-meat": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/squid-rings": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/tandoori-chicken-wings": "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/boneless-chicken-thigh": "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/seafood-mix": "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80",
    "meat-seafood/marinated-fish-tikka": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80",

    # SHOPPING
    "shopping/reusable-shopping-tote": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80",
    "shopping/travel-umbrella": "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=600&auto=format&fit=crop&q=80",
    "shopping/stainless-steel-lunch-box": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&auto=format&fit=crop&q=80",
    "shopping/digital-kitchen-scale": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "shopping/wireless-doorbell": "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80",
    "shopping/cotton-apron": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&auto=format&fit=crop&q=80",
    "shopping/travel-neck-pillow": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&auto=format&fit=crop&q=80",
    "shopping/waterproof-raincoat": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&auto=format&fit=crop&q=80",
    "shopping/rechargeable-torch": "https://images.unsplash.com/photo-1586864387789-628af9feed72?w=600&auto=format&fit=crop&q=80",
    "shopping/ceramic-planter": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "shopping/photo-album": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    "shopping/luggage-organizer-set": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    "shopping/shoe-care-kit": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
    "shopping/desk-fan": "https://images.unsplash.com/photo-1618941723389-7f59d57a16f8?w=600&auto=format&fit=crop&q=80",
    "shopping/portable-blender": "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&auto=format&fit=crop&q=80",
    "shopping/emergency-sewing-kit": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "shopping/car-phone-holder": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    "shopping/laundry-detergent-pods": "https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=600&auto=format&fit=crop&q=80",
    "shopping/reusable-straw-set": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
    "shopping/mosquito-repellent": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",

    # SERVICES
    "services/home-deep-cleaning": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    "services/laptop-repair-visit": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
    "services/ac-maintenance-service": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    "services/plumber-inspection": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80",
    "services/electrician-visit": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    "services/salon-at-home": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&auto=format&fit=crop&q=80",
    "services/pest-control-treatment": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    "services/car-wash-service": "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&auto=format&fit=crop&q=80",
    "services/appliance-installation": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    "services/mobile-screen-repair": "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
    "services/packers-consultation": "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=600&auto=format&fit=crop&q=80",
    "services/photography-session": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    "services/fitness-training-session": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&auto=format&fit=crop&q=80",
    "services/yoga-class-pass": "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&auto=format&fit=crop&q=80",
    "services/document-printing-service": "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=600&auto=format&fit=crop&q=80",
    "services/tailoring-alteration": "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&auto=format&fit=crop&q=80",
    "services/carpenter-visit": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    "services/geyser-repair": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    "services/water-purifier-service": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80",
    "services/bike-service-appointment": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",

    # RIDE
    "ride/economy-city-ride": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/premium-sedan-ride": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80",
    "ride/airport-drop-ride": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&auto=format&fit=crop&q=80",
    "ride/airport-pickup-ride": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&auto=format&fit=crop&q=80",
    "ride/outstation-cab-booking": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80",
    "ride/hourly-rental-ride": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/women-safety-ride": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/late-night-ride": "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=600&auto=format&fit=crop&q=80",
    "ride/electric-scooter-ride": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    "ride/bike-taxi-ride": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    "ride/shared-ride-seat": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/wheelchair-accessible-ride": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80",
    "ride/pet-friendly-ride": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/corporate-commute-ride": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80",
    "ride/railway-station-transfer": "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&auto=format&fit=crop&q=80",
    "ride/wedding-guest-shuttle": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80",
    "ride/intercity-ride": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80",
    "ride/school-pickup-ride": "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop&q=80",
    "ride/weekend-getaway-ride": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80",
    "ride/driver-on-demand": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80",

    # PARCEL
    "parcel/same-day-document-delivery": "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=600&auto=format&fit=crop&q=80",
    "parcel/express-small-parcel": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/fragile-item-delivery": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/grocery-parcel-delivery": "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80",
    "parcel/medicine-drop-service": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    "parcel/birthday-gift-delivery": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&auto=format&fit=crop&q=80",
    "parcel/office-courier-pickup": "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=600&auto=format&fit=crop&q=80",
    "parcel/intercity-parcel-booking": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/return-parcel-collection": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/large-box-delivery": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/laptop-safe-delivery": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80",
    "parcel/cake-delivery-service": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    "parcel/flower-delivery-service": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&auto=format&fit=crop&q=80",
    "parcel/clothing-return-pickup": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format&fit=crop&q=80",
    "parcel/marketplace-seller-parcel": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/legal-document-courier": "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=600&auto=format&fit=crop&q=80",
    "parcel/bike-parcel-delivery": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80",
    "parcel/scheduled-parcel-drop": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/cashless-cod-parcel": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",
    "parcel/temperature-safe-parcel": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&auto=format&fit=crop&q=80",

    # HOME SERVICES
    "home-services/bathroom-deep-cleaning": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80",
    "home-services/kitchen-deep-cleaning": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&auto=format&fit=crop&q=80",
    "home-services/sofa-shampooing": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80",
    "home-services/mattress-cleaning": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop&q=80",
    "home-services/full-home-sanitisation": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    "home-services/ac-installation": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    "home-services/ceiling-fan-repair": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80",
    "home-services/tap-leakage-repair": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80",
    "home-services/wall-painting-consultation": "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&auto=format&fit=crop&q=80",
    "home-services/carpenter-furniture-repair": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    "home-services/washing-machine-repair": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&auto=format&fit=crop&q=80",
    "home-services/refrigerator-repair": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-services/microwave-repair": "https://images.unsplash.com/photo-1574269909862-7e4d705a4d08?w=600&auto=format&fit=crop&q=80",
    "home-services/ro-water-purifier-repair": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&auto=format&fit=crop&q=80",
    "home-services/gas-stove-service": "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80",
    "home-services/balcony-gardening-help": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    "home-services/curtain-installation": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
    "home-services/pest-control-visit": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
    "home-services/home-appliance-checkup": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    "home-services/move-in-cleaning": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80",
}

def generate_svg_asset(cat_slug, item_name, prod_slug, target_file):
    # Vector illustration generator for products if download falls back
    title = item_name
    category_title = cat_slug.replace('-', ' ').title()
    svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fafafa"/>
      <stop offset="100%" stop-color="#f0f2f5"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#e8590c"/>
      <stop offset="100%" stop-color="#f7941d"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="32"/>
  <circle cx="300" cy="260" r="140" fill="url(#accent)" opacity="0.12"/>
  <rect x="180" y="160" width="240" height="200" rx="24" fill="#ffffff" stroke="#e5e7eb" stroke-width="4" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.05))"/>
  <path d="M250 240h100M250 280h60" stroke="#e8590c" stroke-width="8" stroke-linecap="round"/>
  <text x="300" y="430" text-anchor="middle" fill="#1f2937" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="26" font-weight="700">{title}</text>
  <text x="300" y="470" text-anchor="middle" fill="#6b7280" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="18" font-weight="500">{category_title}</text>
</svg>'''
    with open(target_file, "w", encoding="utf-8") as f:
        f.write(svg_content)

def main():
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "src", "assets", "products"))
    os.makedirs(base_dir, exist_ok=True)

    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
    total_added = 0
    total_existing = 0

    for cat_slug, items in CATEGORIES_PRODUCTS.items():
        cat_dir = os.path.join(base_dir, cat_slug)
        os.makedirs(cat_dir, exist_ok=True)

        for item_name in items:
            prod_slug = slugify(item_name)
            key = f"{cat_slug}/{prod_slug}"
            
            existing_files = [f for f in os.listdir(cat_dir) if f.startswith(prod_slug + ".")]
            if existing_files:
                total_existing += 1
                continue

            target_file = os.path.join(cat_dir, f"{prod_slug}.jpg")
            url = PRODUCT_PHOTOS.get(key)
            
            downloaded = False
            if url:
                try:
                    req = urllib.request.Request(url, headers=headers)
                    with urllib.request.urlopen(req, timeout=8) as resp:
                        data = resp.read()
                        if len(data) > 1000:
                            with open(target_file, "wb") as f:
                                f.write(data)
                            total_added += 1
                            downloaded = True
                            print(f"Downloaded [{cat_slug}] {prod_slug}.jpg")
                except Exception as e:
                    print(f"Failed to download {key}: {e}")

            if not downloaded:
                svg_file = os.path.join(cat_dir, f"{prod_slug}.svg")
                generate_svg_asset(cat_slug, item_name, prod_slug, svg_file)
                total_added += 1
                print(f"Generated SVG asset for [{cat_slug}] {prod_slug}.svg")

    print(f"\nFINISH! Existing: {total_existing}, New Assets Added: {total_added}")

if __name__ == "__main__":
    main()
