// Business Information
export const BUSINESS = {
  name: 'Anaya Fashion Hub',
  tagline: 'Fashion That Speaks',
  type: 'Garment Wholesaler & Retailer',
  whatsapp: '+917801988097',
  whatsappGroup: 'https://chat.whatsapp.com/GCaMd6c0uQqFRVx1qtcKpx',
  instagram: 'https://www.instagram.com/anaya_fashion_hub_01/',
  instagramHandle: '@anaya_fashion_hub_01',
  location: 'Shakti Tenement Isnapur, Ahmedabad, Gujarat, India',
  hours: '10:00 AM to 8:00 PM',
  delivery: 'Pan India',
  email: '',
};

// WhatsApp order message template
export const buildWhatsAppMessage = ({ productName, productCode, price, size, quantity }) => {
  const message = `Hello Anaya Fashion Hub,

I would like to order:

Product: ${productName}
Product Code: ${productCode}
Price: ₹${price}
Size: ${size}
Quantity: ${quantity}

Please share payment and delivery details.`;
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
};

// WhatsApp general contact
export const WHATSAPP_URL = `https://wa.me/${BUSINESS.whatsapp}`;

// Google Sheets CSV export URL
// Replace SHEET_ID with your actual Google Sheets ID
// Sheet must be published: File > Share > Publish to web > CSV
export const PRODUCTS_CSV_URL = import.meta.env.VITE_PRODUCTS_CSV_URL || null;

// Products per page
export const PRODUCTS_PER_PAGE = 24;
