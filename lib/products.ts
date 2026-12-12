export type Product={id:string;title:string;price:number;image:string;category:string;brand:string;rating:number;description:string};
const p=(id:string,title:string,price:number,image:string,category:string,brand:string,description:string,rating=4.5):Product=>({id,title,price,image:`/products/${image}.png`,category,brand,description,rating});
export const products=[
p("1","Running Shoes",99,"shoes","Clothing","Stride","Lightweight cushioned shoes for daily runs."),
p("2","Wireless Headphones",99,"headphones","Electronics","Sonic","Wireless audio with all-day comfort."),
p("3","Backpack",129,"backpack","Home","Carry","Roomy backpack with a padded laptop sleeve."),
p("4","Smartwatch",249,"watch","Electronics","Sonic","Track fitness and notifications on your wrist."),
p("5","Sunglasses",149,"sunglasses","Clothing","Stride","UV-protective lenses in a classic frame."),
p("6","Digital Camera",499,"camera","Electronics","Optix","Compact camera with sharp, detailed photos."),
p("7","T-shirt",29,"tshirt","Clothing","Carry","Soft cotton tee with a regular fit."),
p("8","Smartphone",699,"phone","Electronics","Optix","Bright edge-to-edge display, fast chip and all-day battery."),
];
export const categories=["All","Electronics","Clothing","Home"];
export const brands=["All","Stride","Sonic","Carry","Optix"];
