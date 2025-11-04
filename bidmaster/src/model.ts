export class Model {
    itemsToAuction: Item[];
    currentItem: Item | null;
    soldItems: Item[];
    appStatus: number; 
    // 1 = not started
    // 2 = user clicked start button but auction hasn't started yet
    // 3 = auction is active
    // 4 = auction ended, showing results
    totalProfit: number;

    // Auction BidMaster
    //
    // Keep track of items being auctioned
    // ... Bidders, etc
    constructor() {
        this.itemsToAuction = [];
        this.currentItem = null;
        this.soldItems = [];
        this.appStatus = 1;
        this.totalProfit = 0;
    }
}

export class Item {
    id: string;
    name: string;
    description: string;
    initialPrice: number;
    bids: Bid[];

    constructor(name: string, description: string, initialPrice: number) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.description = description;
        this.initialPrice = initialPrice;
        this.bids = [];
    }
}

export class Bid {
    bidderName: string;
    price: number;

    constructor(bidderName: string, price: number) {
        this.bidderName = bidderName;
        this.price = price;
        this.price = price;
    }
}