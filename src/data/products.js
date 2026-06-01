import Papa from 'papaparse';
import { PRODUCTS_CSV_URL } from '../utils/constants.js';

// Local fallback product data (from CSV)
const LOCAL_PRODUCTS_CSV = `Product ID,Category,Sub Category,Product Name,Price,Sizes,Description,Status,Featured,New Arrivals,Image,Product Link Name,Stock Status,Display
KBLZ1,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,Yes,Yes,KBLZ1.png,Blazer,In,Yes
KBLZ2,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ2.png,Blazer,In,Yes
KBLZ3,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ3.png,Blazer,In,Yes
KBLZ4,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,Yes,No,KBLZ4.png,Blazer,In,Yes
KBLZ5,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ5.png,Blazer,In,Yes
KBLZ6,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ6.png,Blazer,In,Yes
KBLZ7,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ7.png,Blazer,In,Yes
KBLZ8,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,Yes,Yes,KBLZ8.png,Blazer,In,Yes
KBLZ9,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ9.png,Blazer,In,Yes
KBLZ10,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ10.png,Blazer,In,Yes
KBLZ11,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,Yes,KBLZ11.png,Blazer,In,Yes
KBLZ12,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ12.png,Blazer,In,Yes
KBLZ13,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,Yes,No,KBLZ13.png,Blazer,In,Yes
KBLZ14,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ14.png,Blazer,In,Yes
KBLZ15,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,Yes,KBLZ15.png,Blazer,In,Yes
KBLZ16,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ16.png,Blazer,In,Yes
KBLZ17,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ17.png,Blazer,In,Yes
KBLZ18,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ18.png,Blazer,In,Yes
KBLZ19,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,Yes,KBLZ19.png,Blazer,In,Yes
KBLZ20,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ20.png,Blazer,In,Yes
KBLZ21,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ21.png,Blazer,In,Yes
KBLZ22,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ22.png,Blazer,In,Yes
KBLZ23,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,Yes,KBLZ23.png,Blazer,In,Yes
KBLZ24,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,No,No,KBLZ24.png,Blazer,In,Yes
KBLZ25,Kids,Kids Blazer,Blazer,599,5 to 15,Best for all Events,Active,Yes,No,KBLZ25.png,Blazer,In,Yes
LDSFN1,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN1.png,Chiffon Dress,In,Yes
LDSFN2,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,Yes,No,LDSFN2.png,Chiffon Dress,In,Yes
LDSFN3,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN3.png,Chiffon Dress,In,Yes
LDSFN4,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,Yes,No,LDSFN4.png,Chiffon Dress,In,Yes
LDSFN5,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN5.png,Chiffon Dress,In,Yes
LDSFN6,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN6.png,Chiffon Dress,In,Yes
LDSFN7,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN7.png,Chiffon Dress,In,Yes
LDSFN8,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN8.png,Chiffon Dress,In,Yes
LDSFN9,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN9.png,Chiffon Dress,In,Yes
LDSFN10,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN10.png,Chiffon Dress,In,Yes
LDSFN11,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN11.png,Chiffon Dress,In,Yes
LDSFN12,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN12.png,Chiffon Dress,In,Yes
LDSFN13,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN13.png,Chiffon Dress,In,Yes
LDSFN14,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN14.png,Chiffon Dress,In,Yes
LDSFN15,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN15.png,Chiffon Dress,In,Yes
LDSFN16,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN16.png,Chiffon Dress,In,Yes
LDSFN17,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN17.png,Chiffon Dress,In,Yes
LDSFN18,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN18.png,Chiffon Dress,In,Yes
LDSFN19,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN19.png,Chiffon Dress,In,Yes
LDSFN20,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN20.png,Chiffon Dress,In,Yes
LDSFN21,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN21.png,Chiffon Dress,In,Yes
LDSFN22,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN22.png,Chiffon Dress,In,Yes
LDSFN23,Ladies,Chiffon Dress,One Piece,499,"M, L, XL",Premium collection,Active,No,No,LDSFN23.png,Chiffon Dress,In,Yes`;

function parseCSV(csvText) {
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });

  return result.data
    .filter(row => {
      const display = (row['Display'] || row['display'] || '').trim().toLowerCase();
      const status = (row['Status'] || row['status'] || '').trim().toLowerCase();
      return display === 'yes' && status === 'active';
    })
    .map(row => ({
      id: (row['Product ID'] || '').trim(),
      category: (row['Category'] || '').trim(),
      subCategory: (row['Sub Category'] || '').trim(),
      name: (row['Product Name'] || '').trim(),
      price: parseInt(row['Price']) || 0,
      sizes: (row['Sizes'] || '').trim(),
      description: (row['Description'] || '').trim(),
      status: (row['Status'] || '').trim(),
      featured: (row['Featured'] || '').trim().toLowerCase() === 'yes',
      newArrival: (row['New Arrivals'] || row['New Arrival'] || '').trim().toLowerCase() === 'yes',
      image: (row['Image'] || '').trim(),
      stockStatus: (row['Stock Status'] || '').trim().toLowerCase(),
      display: (row['Display'] || '').trim().toLowerCase() === 'yes',
    }));
}

export async function fetchProducts() {
  // If Google Sheets URL is configured, fetch from there
  if (PRODUCTS_CSV_URL) {
    try {
      const response = await fetch(PRODUCTS_CSV_URL);
      if (response.ok) {
        const text = await response.text();
        return parseCSV(text);
      }
    } catch (err) {
      console.warn('Failed to fetch from Google Sheets, using local data:', err);
    }
  }
  // Fallback to local data
  return parseCSV(LOCAL_PRODUCTS_CSV);
}

export function getImageUrl(imageFile) {
  if (!imageFile) return '/images/placeholder.jpg';
  return `/images/${imageFile}`;
}

export function getSizeArray(sizesStr) {
  if (!sizesStr) return [];
  // Handle ranges like "5 to 15" → generate array
  const rangeMatch = sizesStr.match(/^(\d+)\s+to\s+(\d+)$/i);
  if (rangeMatch) {
    const start = parseInt(rangeMatch[1]);
    const end = parseInt(rangeMatch[2]);
    return Array.from({ length: end - start + 1 }, (_, i) => String(start + i));
  }
  // Handle comma-separated like "M, L, XL"
  return sizesStr.split(',').map(s => s.trim()).filter(Boolean);
}
