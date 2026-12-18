// 1. Szálláshely kategóriák (az API pontosan ezeket az angol kulcsokat várja)
export enum EPropertyCategory {
  Hotel = 'Hotel',
  Pension = 'Pension',
  Apartment = 'Apartment',
  Guesthouse = 'Guesthouse',
}

// 2. Foglalási státuszok
export enum EBookingStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Cancelled = 'Cancelled',
}

// 3. Három szobatípus árazása (minden szálláshelyhez kötelező)
export interface IRoomPrices {
  Standard: number;
  Superior: number;
  Family: number;
}

// 4. Szálláshely elem a listázó oldalon (GET /properties)
export interface IPropertyListItem {
  id: string;
  imageUrl: string;
  name: string;
  location: string;
  category: EPropertyCategory;
}

// 5. Teljes szálláshely adatlap a szerkesztéshez (GET /properties/:id)
// Az "extends" kulcsszó ugyanaz, mint C#-ban a ":" öröklődés: átveszi az összes fenti mezőt
export interface IProperty extends IPropertyListItem {
  description: string;
  address: string;
  roomPrices: IRoomPrices;
}

// 6. Szálláshely létrehozásakor/módosításakor küldött adat (id nélkül, mert azt a szerver adja)
export type PropertyPayload = Omit<IProperty, 'id'>;

// 7. Foglalás elem a listázó oldalon (GET /bookings)
export interface IBooking {
  id: string;
  guestName: string;
  propertyName: string;
  start: string;
  end: string;
  status: EBookingStatus;
}

// 8. Áttekintés oldal adatszerkezete (GET /properties/:id/overview)
export interface IOverview {
  today: {
    booked: number;
    checkIns: number;
    checkOuts: number;
  };
  recentBookings: {
    id: string;
    guestName: string;
    propertyName: string;
    start: string;
    end: string;
  }[];
  upcomingCheckIns: {
    imageUrl: string;
    guestName: string;
    propertyName: string;
    date: string;
  }[];
}