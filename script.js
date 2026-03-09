/* NAVIGATION */

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function goHome(){ showPage("home"); }
function goDetails(){ showPage("detailsPage"); }
function goReviews(){ showPage("reviewsPage"); }
function goContact(){ showPage("contactPage"); }
function goBookingChoice(){ showPage("bookingChoicePage"); }
function goBooking(){ showPage("bookingPage"); }
function goThankYou(){ showPage("thankyouPage"); }


/* DARK MODE */

function toggleMode(){
document.body.classList.toggle("dark");
}


/* RESTAURANT CREATOR */

function createRestaurant(name,city,image,foods,phone,hours){
return{
name:name,
city:city,
image:image,
foods:foods,
phone:phone,
hours:hours,
address:name+", "+city,
reviews:["Excellent service!","Amazing taste!","Worth visiting again!"]
}
}


/* RESTAURANT DATA */

const cities={


Hyderabad:[
createRestaurant("Paradise","Hyderabad","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Royal Dum Biryani","Mutton Shorba","Nizami Chicken","Irani Chai","Osmania Biscuits","Qubani Ka Meetha","Mughlai Roti"],
"+91 9000011111","10AM - 11:30PM"),
createRestaurant("Shah Ghouse","Hyderabad","https://images.unsplash.com/photo-1596797038530-2c107229654b",
["Special Haleem","Pathar Roast","Talawa Gosht","Sheermal","Chicken Zafrani","Double Ka Meetha","Mutton Soup"],
"+91 9000022222","9:30AM - 12AM"),
createRestaurant("Bawarchi","Hyderabad","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Chicken Fry","Egg Biryani","Chicken Biryani","Veg Kurma","Paneer Handi","Apricot Delight","Butter Kulcha"],
"+91 9000033333","11AM - 11PM"),
createRestaurant("Pista House","Hyderabad","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Ramzan Haleem","Arabic Mandi","Pista Falooda","Chicken Shawarma","Luqmi","Firni","Dry Fruit Shake"],
"+91 9000044444","8AM - 11PM"),
createRestaurant("Kritunga","Hyderabad","https://images.unsplash.com/photo-1558030006-450675393462",
["Andhra Kodi Fry","Gongura Mutton","Ragi Sangati","Pulihora","Pesarattu","Sweet Pongal","Ghee Rice"],
"+91 9000055555","10:30AM - 10:30PM"),
createRestaurant("Chutneys","Hyderabad","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Multi Chutney Idli","Rava Dosa","Curd Rice","Tomato Soup","Upma","Mysore Bonda","Badam Milk"],
"+91 9000066666","7AM - 10PM"),
createRestaurant("Cafe Bahar","Hyderabad","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Special Dum Biryani","Mutton Curry","Tandoori Roti","Veg Fried Rice","Chicken 555","Caramel Custard","Fresh Lime Soda"],
"+91 9000077777","10AM - 11PM")
],

/* ================= VIZAG ================= */
Vizag:[
createRestaurant("Daspalla","Vizag","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Coastal Fish Fry","Prawn Masala","Crab Pepper Roast","Seafood Pulav","Royyala Iguru","Rava Fish","Coconut Payasam"],
"+91 9010011111","10:00 AM - 10:30 PM"),

createRestaurant("Spicy Venue","Vizag","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Andhra Chicken Curry","Gongura Prawns","Mutton Keema","Veg Korma","Paneer Pepper Fry","Tomato Rasam","Kesari Halwa"],
"+91 9010022222","11:00 AM - 11:00 PM"),

createRestaurant("Tycoon","Vizag","https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
["Chicken Lollipop","Mixed Fried Rice","Chilli Paneer","Egg Noodles","Sweet Corn Soup","Dragon Chicken","Ice Cream Sundae"],
"+91 9010033333","12:00 PM - 11:30 PM"),

createRestaurant("Mekong","Vizag","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Thai Green Curry","Schezwan Rice","Spring Rolls","Lemon Coriander Soup","Kung Pao Chicken","Dim Sums","Caramel Pudding"],
"+91 9010044444","12:00 PM - 10:30 PM"),

createRestaurant("Sairam Parlour","Vizag","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Masala Dosa","Poori Bhaji","Rava Upma","Ghee Pongal","Medu Vada","Filter Coffee","Badam Milk"],
"+91 9010055555","7:00 AM - 9:30 PM"),

createRestaurant("Vista","Vizag","https://images.unsplash.com/photo-1558030006-450675393462",
["Butter Naan","Chicken Tikka Masala","Paneer Butter Masala","Jeera Rice","Mutton Rogan Josh","Gulab Jamun","Lassi"],
"+91 9010066666","11:30 AM - 10:30 PM"),

createRestaurant("Sea Inn","Vizag","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Grilled Pomfret","Prawn Biryani","Fish Tikka","Seafood Soup","Tandoori Crab","Veg Manchurian","Chocolate Mousse"],
"+91 9010077777","10:00 AM - 11:00 PM")
],
/* ================= VIJAYAWADA ================= */
Vijayawada:[
createRestaurant("Babai Hotel","Vijayawada","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Idli Sambar","Ghee Dosa","Karam Podi Idli","Curd Rice","Pesarattu","Pulihora","Sweet Pongal"],
"+91 9020011111","6:30 AM - 10:00 PM"),

createRestaurant("Sweet Magic","Vijayawada","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Kaju Katli","Rasgulla","Motichoor Laddu","Milk Cake","Dry Fruit Halwa","Jalebi","Badusha"],
"+91 9020022222","9:00 AM - 9:30 PM"),

createRestaurant("Minerva","Vijayawada","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Veg Biryani","Paneer Tikka","Dal Fry","Butter Roti","Mushroom Masala","Veg Fried Rice","Rasmalai"],
"+91 9020033333","11:00 AM - 10:30 PM"),

createRestaurant("Ironhill","Vijayawada","https://images.unsplash.com/photo-1558030006-450675393462",
["BBQ Chicken","Smoked Lamb","Grill Fish","Corn Salad","Garlic Bread","Cheese Pasta","Brownie Fudge"],
"+91 9020044444","12:00 PM - 11:30 PM"),

createRestaurant("BBQ Nation","Vijayawada","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Live Grill Prawns","Tandoori Wings","Mutton Seekh","Grilled Pineapple","Veg Skewers","Kulfi","Ice Cream"],
"+91 9020055555","12:00 PM - 11:00 PM"),

createRestaurant("Temptations","Vijayawada","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Chicken Biryani","Mutton Curry","Egg Fried Rice","Chilli Chicken","Paneer 65","Roti Basket","Carrot Halwa"],
"+91 9020066666","11:00 AM - 10:30 PM"),

createRestaurant("Southern Spice","Vijayawada","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Andhra Thali","Gongura Chicken","Natukodi Pulusu","Ragi Mudde","Tomato Pappu","Boondi Laddu","Butter Milk"],
"+91 9020077777","10:00 AM - 10:00 PM")
],

/* ================= MUMBAI ================= */
Mumbai:[
createRestaurant("Leopold Cafe","Mumbai","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Bombay Sandwich","Chicken Stroganoff","Prawn Tempura","Veg Au Gratin","Chocolate Brownie","Cold Coffee","Garlic Toast"],
"+91 9030011111","9:00 AM - 12:00 AM"),

createRestaurant("Bademiya","Mumbai","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Seekh Kebab","Chicken Baida Roti","Mutton Roll","Tandoori Chicken","Roomali Roti","Firni","Falooda"],
"+91 9030022222","4:00 PM - 3:00 AM"),

createRestaurant("Trishna","Mumbai","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Butter Garlic Crab","Prawn Koliwada","Tandoori Lobster","Seafood Biryani","Neer Dosa","Tender Coconut Payasam","Fish Fry"],
"+91 9030033333","12:00 PM - 11:30 PM"),

createRestaurant("Cafe Madras","Mumbai","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Filter Coffee","Rava Dosa","Sambar Vada","Curd Vada","Tomato Uttapam","Kesari Bath","Buttermilk"],
"+91 9030044444","7:00 AM - 10:00 PM"),

createRestaurant("Delhi Darbar","Mumbai","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Mutton Biryani","Butter Chicken","Paneer Lababdar","Chicken Reshmi","Dal Tadka","Naan Basket","Kheer"],
"+91 9030055555","11:00 AM - 11:00 PM"),

createRestaurant("Britannia","Mumbai","https://images.unsplash.com/photo-1558030006-450675393462",
["Berry Pulav","Sali Boti","Caramel Custard","Chicken Dhansak","Mutton Cutlet","Lemon Soda","Ice Cream"],
"+91 9030066666","12:00 PM - 10:00 PM"),

createRestaurant("Haji Ali Juice","Mumbai","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Strawberry Cream","Dry Fruit Shake","Mango Smoothie","Pineapple Juice","Chikoo Shake","Falooda Royal","Sandwich Toast"],
"+91 9030077777","10:00 AM - 1:00 AM")
],

/* ================= KERALA ================= */
Kerala:[
createRestaurant("Paragon","Kerala","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Malabar Biryani","Fish Mango Curry","Chicken Varutharachathu","Kerala Parotta","Beef Ularthiyathu","Prawn Roast","Payasam"],
"+91 9040011111","11:00 AM - 10:30 PM"),

createRestaurant("Villa Maya","Kerala","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Herb Chicken","Seafood Platter","Pumpkin Soup","Lamb Stew","Appam","Caramel Pudding","Fresh Lime Juice"],
"+91 9040022222","12:00 PM - 11:00 PM"),

createRestaurant("Kayees","Kerala","https://images.unsplash.com/photo-1558030006-450675393462",
["Kayees Biryani","Mutton Curry","Fish Fry","Ghee Rice","Chicken Roast","Boiled Tapioca","Elaneer Payasam"],
"+91 9040033333","11:30 AM - 9:30 PM"),

createRestaurant("Oceanos","Kerala","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Grilled Snapper","Calamari Fry","Lobster Thermidor","Seafood Soup","Garlic Prawns","Fish Moilee","Ice Cream Delight"],
"+91 9040044444","12:00 PM - 10:30 PM"),

createRestaurant("Dhe Puttu","Kerala","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Puttu Kadala","Chicken Puttu","Beef Puttu","Veg Puttu","Banana Puttu","Egg Roast","Black Tea"],
"+91 9040055555","8:00 AM - 9:00 PM"),

createRestaurant("Zam Zam","Kerala","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Shawarma","Al Faham Chicken","Mandi Rice","Hummus","Kubboos","Arabic Salad","Baklava"],
"+91 9040066666","10:00 AM - 11:30 PM"),

createRestaurant("Fusion Bay","Kerala","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Kerala Fish Curry","Prawn Fry","Veg Stew","Appam","Mushroom Roast","Tender Coconut Shake","Kesari"],
"+91 9040077777","11:00 AM - 10:00 PM")
],

/* ================= BANGLORE ================= */ 

Bangalore:[
createRestaurant("Vidyarthi Bhavan","Bangalore","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Masala Dosa","Filter Coffee","Khara Bath","Chow Chow Bath","Rava Vada","Kesari Bath","Milk Coffee"],
"+91 9050011111","6:30 AM - 11:30 AM"),

createRestaurant("CTR","Bangalore","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Butter Masala Dosa","Idli Vada","Rava Dosa","Upma","Kesari","Coffee","Bisi Bele Bath"],
"+91 9050022222","7:00 AM - 12:00 PM"),

createRestaurant("Empire","Bangalore","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Donne Biryani","Grill Chicken","Mutton Fry","Butter Naan","Chicken Kabab","Veg Soup","Ice Cream"],
"+91 9050033333","11:00 AM - 11:30 PM"),

createRestaurant("Nagarjuna","Bangalore","https://images.unsplash.com/photo-1558030006-450675393462",
["Andhra Meals","Gongura Chicken","Mutton Curry","Ragi Mudde","Tomato Dal","Boondi Sweet","Butter Milk"],
"+91 9050044444","11:30 AM - 10:30 PM"),

createRestaurant("Meghana Foods","Bangalore","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Special Biryani","Chicken 65","Paneer Biryani","Egg Curry","Mutton Kebab","Jeera Rice","Double Ka Meetha"],
"+91 9050055555","11:00 AM - 11:00 PM"),

createRestaurant("Truffles","Bangalore","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["BBQ Burger","Cheese Fries","Pasta Alfredo","Chicken Steak","Cold Coffee","Brownie","Nachos"],
"+91 9050066666","11:00 AM - 10:30 PM"),

createRestaurant("Corner House","Bangalore","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Death By Chocolate","Hot Chocolate Fudge","Fruit Sundae","Vanilla Scoop","Chocolate Cake","Milkshake","Ice Cream Delight"],
"+91 9050077777","10:30 AM - 11:00 PM")
],

/* ================= CHENNAI ================= */
Chennai:[
createRestaurant("Murugan Idli","Chennai","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Soft Idli","Mini Idli","Pongal","Ghee Roast","Medu Vada","Filter Coffee","Sweet Pongal"],
"+91 9060011111","6:00 AM - 10:30 PM"),

createRestaurant("Annalakshmi","Chennai","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["South Indian Thali","Paneer Masala","Curd Rice","Veg Biryani","Dal Fry","Roti","Payasam"],
"+91 9060022222","11:30 AM - 10:00 PM"),

createRestaurant("Buhari","Chennai","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Chicken 65","Mutton Biryani","Tandoori Chicken","Egg Fried Rice","Butter Chicken","Naan","Falooda"],
"+91 9060033333","11:00 AM - 11:30 PM"),

createRestaurant("Saravana Bhavan","Chennai","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Masala Dosa","Sambar Rice","Curd Vada","Poori","Uttapam","Coffee","Kesari"],
"+91 9060044444","7:00 AM - 10:00 PM"),

createRestaurant("Sangeetha","Chennai","https://images.unsplash.com/photo-1558030006-450675393462",
["Onion Rava Dosa","Veg Meals","Pesarattu","Tomato Rice","Paneer Curry","Chapati","Sweet Poli"],
"+91 9060055555","7:30 AM - 10:00 PM"),

createRestaurant("Palmshore","Chennai","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Arabian Mandi","Grill Fish","Shawarma","Hummus","Kubboos","Falafel","Baklava"],
"+91 9060066666","12:00 PM - 11:00 PM"),

createRestaurant("Zaitoon","Chennai","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["BBQ Chicken","Mutton Kebab","Paneer Tikka","Butter Naan","Chicken Shawarma","Veg Soup","Caramel Custard"],
"+91 9060077777","11:00 AM - 11:30 PM")
],

/* ================= DELHI ================= */
Delhi:[
createRestaurant("Karim's","Delhi","https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
["Mutton Korma","Chicken Jahangiri","Seekh Kebab","Sheermal","Brain Curry","Tandoori Roti","Kheer"],
"+91 9070011111","11:00 AM - 11:00 PM"),

createRestaurant("Paranthe Wali Gali","Delhi","https://images.unsplash.com/photo-1589302168068-964664d93dc0",
["Aloo Paratha","Paneer Paratha","Mix Veg Paratha","Lassi","Pickle Platter","Rabri","Jalebi"],
"+91 9070022222","9:00 AM - 10:00 PM"),

createRestaurant("Bukhara","Delhi","https://images.unsplash.com/photo-1550547660-d9450f859349",
["Dal Bukhara","Tandoori Chicken","Paneer Tikka","Seekh Kebab","Butter Naan","Mutton Curry","Phirni"],
"+91 9070033333","12:30 PM - 11:30 PM"),

createRestaurant("Indian Accent","Delhi","https://images.unsplash.com/photo-1558030006-450675393462",
["Blue Cheese Naan","Galouti Kebab","Duck Khurchan","Mushroom Kulcha","Dal Moradabadi","Chocolate Sphere","Sorbet"],
"+91 9070044444","12:00 PM - 10:30 PM"),

createRestaurant("Haldiram's","Delhi","https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
["Chole Bhature","Raj Kachori","Paneer Kulcha","Veg Thali","Samosa","Rasgulla","Milk Shake"],
"+91 9070055555","9:00 AM - 10:00 PM"),

createRestaurant("Rajinder Da Dhaba","Delhi","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
["Butter Chicken","Afghani Chicken","Mutton Tikka","Rumali Roti","Dal Makhani","Jeera Rice","Ice Cream"],
"+91 9070066666","12:00 PM - 11:00 PM"),

createRestaurant("Gulati","Delhi","https://images.unsplash.com/photo-1551024601-bec78aea704b",
["Chicken Tikka","Paneer Butter Masala","Mutton Rogan Josh","Naan","Veg Pulao","Kulfi","Falooda"],
"+91 9070077777","11:30 AM - 11:30 PM")
]


};

/* LOAD CITY */

let selectedRestaurant=null;

function loadCity(city){

if(!city) return;

restaurantList.innerHTML="";

cities[city].forEach((res,index)=>{

restaurantList.innerHTML+=`
<div class="card" onclick="openDetails('${city}',${index})">
<img src="${res.image}">
<h3>${res.name}</h3>
</div>
`;

});
}


/* OPEN DETAILS */

function openDetails(city,index){

selectedRestaurant=cities[city][index];

goDetails();

resName.innerText=selectedRestaurant.name;
resImg.src=selectedRestaurant.image;

foodList.innerHTML="";
selectedRestaurant.foods.forEach(f=>foodList.innerHTML+=`<li>${f}</li>`);

reviewList.innerHTML="";
selectedRestaurant.reviews.forEach(r=>reviewList.innerHTML+=`<div class="review">⭐ ${r}</div>`);

resPhone.innerText=selectedRestaurant.phone;
resAddress.innerText=selectedRestaurant.address;
resHours.innerText=selectedRestaurant.hours;

mapFrame.src="https://maps.google.com/maps?q="+encodeURIComponent(selectedRestaurant.name+" "+selectedRestaurant.city)+"&output=embed";

directionBtn.href="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(selectedRestaurant.name+" "+selectedRestaurant.city);
}


/* ADD REVIEW */

function addReview(){

let text=newReview.value;

if(text.trim()=="") return;

selectedRestaurant.reviews.push(text);

reviewList.innerHTML+=`<div class="review">⭐ ${text}</div>`;

newReview.value="";
}


/* BOOKING */

function skipBooking(){

thankMessage.innerText="Thank You For Visiting 🍽";

document.getElementById("bookingDetails").style.display="none";

goThankYou();

}

function confirmBooking(){

let name=custName.value;
let phone=custPhone.value;
let date=bookingDate.value;
let time=bookingTime.value;
let seats=seatCount.value;

if(name==""||phone==""||date==""||time==""){
alert("Please fill all details!");
return;
}

thankMessage.innerText="🎉 Booking Confirmed!";
document.getElementById("bookingDetails").style.display="block";

thankName.innerText=name;
thankPhone.innerText=phone;
thankDate.innerText=date;
thankTime.innerText=time;
thankSeats.innerText=seats;

goThankYou();

}