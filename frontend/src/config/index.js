import { lazy } from "react";

export const loginFormeControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const registerFormeControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const productFormControls = [
  {
    name: "title",
    label: "Nom du produit",
    placeholder: "Entrez le nom du vêtement",
    componentType: "input",
    type: "text",
  },
  {
    name: "description",
    label: "Description",
    placeholder: "Décrivez le vêtement",
    componentType: "textarea",
  },
  {
    name: "price",
    label: "Prix",
    placeholder: "Entrez le prix",
    componentType: "input",
    type: "number",
  },

  {
    name: "brand",
    label: "Marque",
    placeholder: "Entrez la marque",
    componentType: "input",
    type: "text",
  },
  {
    name: "stock",
    label: "Stock disponible",
    placeholder: "Entrez la quantité en stock",
    componentType: "input",
    type: "number",
  },
  {
    name: "category",
    label: "Catégorie",
    placeholder: "Sélectionnez une catégorie",
    componentType: "select",
    options: [
      { id: "homme", label: "Homme" },
      { id: "femme", label: "Femme" },
      { id: "enfant", label: "Enfant" },
      { id: "standard", label: "Standard" },
    ],
  },
];

export const shopingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Home",
    path: "/shop/home",
  },
  {
    id: "men",
    label: "Men",
    path: "/shop/listing",
  },
  {
    id: "women",
    label: "Women",
    path: "/shop/listing",
  },
  {
    id: "standard",
    label: "Standard",
    path: "/shop/listing",
  },
];

export const sortOptions = [
  { id: "price-lowtohight", label: "Price low to hight" },
  { id: "price-highttolow", label: "Price hight to low" },
  { id: "title-atoz", label: "Title A to Z" },
  { id: "title-ztoa", label: "Title Z to A" },
];

export const categoryOptionMap = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  standard: "Standard",
};

export const brandOptionsMap = {
  nike: "Nike",
  adidas: "Adidas",
  puma: "Puma",
  zara: "Zara",
  gucci: "Gucci"

};

export const filterOptions = {
  category: [
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
    { id: "kids", label: "Kids" },
    { id: "standard", label: "Standard" },
  ],
  brand: [
    { id: "nike", label: "Nike" },
    { id: "adidas", label: "Adidas" },
    { id: "puma", label: "Puma" },
    { id: "zara", label: "Zara" },
    { id:'gucci', label:'Gucci'}
  ],
};
