***-- Model Classes --***



**BidMasterModel**

--------------

**Attributes**

~itemsToBeAuctioned: Item\[]

~currentItem: Item | null

~soldItems: Item\[]

~totalFundsRaised: number

~auctionActive: boolean

**Operations**

+addItem(item: Item): boolean

+startAuction(): void

+bidNextItem(): boolean

+recordBid(bid: Bid): boolean

+sellCurrentItem(): boolean

+closeAuction(): void

+calculateTotalFunds(): number



**Item**

--------------

**Attributes**

~name: string

~description: string

~initialPrice: number

~bids: Bid\[]

~winner: string | null

~finalPrice: number | null

**Operations**

+addBid(bid: Bid): boolean

+getWinningBid(): Bid | null

+getFundsRaised(): number



**Bid**

--------------

**Attributes**

~bidderName: string

~bidPrice: number

**Operations**

+isHigherThan(other: Bid): boolean



***-- UI / App Classes --***



**BidMasterApp**

--------------

**Attributes**

~model: BidMasterModel

~addButton: Button

~bidNextButton: Button

~recordBidButton: Button

~sellItemButton: Button

~closeAuctionButton: Button

~itemsList: ListView<Item>

~currentAuctionView: AuctionView

~soldItemsList: ListView<Item>

~totalFundsLabel: Label



**Operations**

+App(model: BidMasterModel)



***-- Controllers --***



**AddItemController**

**--------------**

**Attributes**

~model: BidMasterModel

~app: BidMasterApp

**Operations**

+addItem(name: string, desc: string, initialPrice: number): boolean



**BidNextItemController**

--------------

**Attributes**

~model: BidMasterModel

~app: BidMasterApp

**Operations**

+bidNextItem(): boolean



**RecordBidController**

**--------------**

Attributes

~model: BidMasterModel

~app: BidMasterApp

**Operations**

+recordBid(price: number, name: string): boolean



**SellItemController**

--------------

**Attributes**

~model: BidMasterModel

~app: BidMasterApp

**Operations**

+sellItem(): boolean



**CloseAuctionController**

--------------

**Attributes**

~model: BidMasterModel

~app: BidMasterApp

**Operations**

+closeAuction(): boolean

