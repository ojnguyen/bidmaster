import React from "react";
import { Item, Bid } from "../model";

function ToAuctionItems({ appStatus, itemsToAuction, addItem } : { appStatus: number; itemsToAuction: Item[]; addItem: () => void }) {

    return (
        <div>
            {appStatus !== 3 ? (
            <div>
                <input data-testid="new-item-name" id="new-item-name" placeholder="Item Name"></input> 
                <input data-testid="new-item-description" id="new-item-description" placeholder="Item Description"></input>
                <input data-testid="new-item-initial-price" id="new-item-initial-price" placeholder="Item Initial Price"></input>
                <button onClick={() => {addItem()}}>Add Item</button>
            </div>
            ) : null}
            <h3><b>Name</b> | <b>Description</b> | <b>Initial Price</b></h3>
            <ul>
                {itemsToAuction.map((item: Item) => (
                    <li key={item.id}>{item.name} | {item.description} | ${item.initialPrice.toFixed(2)}</li>
                ))}
            </ul>
        </div>
    );
}

function CurrentAuction({ currentItem, sellItem, auctionNextItem } : { currentItem: Item | null; sellItem: () => void; auctionNextItem: () => void }) {
    return (
        <div>
            {currentItem ? (
                <div>
                    <p><b>Name:</b> {currentItem.name}</p>
                    <p><b>Description:</b> {currentItem.description}</p>
                    <p><b>Initial Price:</b> ${currentItem.initialPrice.toFixed(2)}</p>
                </div>
            ) : (
                <p>No items currently being auctioned.</p>
            )}
            <button onClick={sellItem}>Sell Item</button>
            <button onClick={auctionNextItem}>Auction Next Item</button>
        </div>
    );
}

function SoldItems( { soldItems } : { soldItems: Item[] } ) {
    return (
        <div>
            <h3><b>Name</b> | <b>Description</b> | <b>Initial Price</b> | <b>Sold Price</b> | <b>Buyer</b></h3>
            <ul>
                {soldItems.length === 0 ? (
                    <p>No items have been sold yet.</p>
                ) : (
                    soldItems.map((item: Item) => (
                        <li key={item.id}>{item.name} | {item.description} | ${item.initialPrice.toFixed(2)} | ${item.bids[0].price.toFixed(2)} | {item.bids[0].bidderName}</li>
                    ))
                )}
            </ul>
        </div>
    );
}

function BidPlacement({ currentItem, recordBid } : { currentItem: Item | null; recordBid: () => void }) {
    return (
        <div>
            {currentItem ? (
                <div>
                    <h3><b>Bidder Name</b> | <b>Bid Amount</b></h3>
                    <ul>
                        {currentItem.bids.length === 0 ? (
                            <p>No bids placed yet.</p>
                        ) : (
                            currentItem.bids.map((bid: Bid, index: number) => (
                                <li key={index}>{bid.bidderName} - ${bid.price.toFixed(2)}</li>
                            ))
                        )}
                    </ul>
                    <input data-testid = "bidder-name" id="bidder-name" placeholder="Bidder Name" />
                    <input data-testid = "bid-amount" id="bid-amount" placeholder="Bid Amount" />
                    <button onClick={() => recordBid()}>Place Bid</button>
                </div>
            ) : (
                <p>No item selected for bidding.</p>
            )}
        </div>
    );
}

export { ToAuctionItems, CurrentAuction, SoldItems, BidPlacement };