export class Model {
    itemsToAuction: Item[];
    currentItem: Item | null;
    soldItems: Item[];
    auctionStatus: boolean; // true if auction is ongoing, false if ended or not started
    appStatus: boolean; // true if app is "running", false if not started or ended
    totalProfit: number;

    // Auction BidMaster
    //
    // Keep track of items being auctioned
    // ... Bidders, etc
    constructor() {
        this.itemsToAuction = [];
        this.currentItem = null;
        this.soldItems = [];
        this.auctionStatus = false;
        this.appStatus = false;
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