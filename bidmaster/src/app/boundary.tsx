import React from "react";
import { Item, Bid } from "../model";
import styles from "./auction.module.css"
import ui from "./ui.module.css";

function ToAuctionItems({ appStatus, itemsToAuction, addItem }: { appStatus: number; itemsToAuction: Item[]; addItem: () => void }) {

    return (
        <div className={styles.section}>
            {appStatus !== 3 ? (
                <div className={styles.addFieldsCard}>
                    <h3>Add a New Item</h3>
                    <div className={styles.inputs}>
                        <input className={ui.input} data-testid="new-item-name" id="new-item-name" placeholder="Item Name"></input>
                        <input className={ui.input} data-testid="new-item-description" id="new-item-description" placeholder="Item Description"></input>
                        <input className={ui.input} data-testid="new-item-initial-price" id="new-item-initial-price" placeholder="Item Initial Price"></input>
                        <button className={ui.button} onClick={() => { addItem() }}>Add Item</button>
                    </div>
                </div>
            ) : null}
            <div className={styles.listContainer}>
                {itemsToAuction.length === 0 ? (
                    <p className={styles.emptyState}>No items to auction.</p>
                ) : (
                    <>
                        <div className={styles.headerRow}>
                            <span>Name</span>
                            <span>Description</span>
                            <span>Initial Price</span>
                        </div>
                        <div className={styles.addFieldsCard}>
                            <ul className={styles.list}>
                                {itemsToAuction.map((item: Item) => (
                                    <li className={styles.listItem} key={item.id}>
                                        <span>{item.name}</span>
                                        <span>{item.description}</span>
                                        <span>${item.initialPrice.toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function CurrentAuction({ currentItem, sellItem, auctionNextItem }: { currentItem: Item | null; sellItem: () => void; auctionNextItem: () => void }) {

    return (
        <div className={styles.section}>
            {currentItem ? (
                <div className={styles.listContainer}>
                    <div className={styles.headerRow}>
                        <span>Name</span>
                        <span>Description</span>
                        <span>Initial Price</span>
                    </div>
                    <div className={styles.addFieldsCard}>
                        <li className={styles.listItem}>
                            <span>{currentItem.name}</span>
                            <span>{currentItem.description}</span>
                            <span>${currentItem.initialPrice.toFixed(2)}</span>
                        </li>
                    </div>
                </div>
            ) : (
                <p className={styles.emptyState}>No items are currently being auctioned.</p>
            )}
            <div className={styles.inputs}>
                <button className={ui.button} onClick={() => { sellItem() }}>Sell Item</button>
                <button className={ui.button} onClick={() => { auctionNextItem() }}>Auction Next Item</button>
            </div>
        </div>
    );
}

function BidPlacement({ currentItem, recordBid }: { currentItem: Item | null; recordBid: () => void }) {

    return (
        <div className={styles.section}>
            {currentItem ? (
                <>
                    <div className={styles.listContainer}>
                        {currentItem.bids.length === 0 ? (
                            <p className={styles.emptyState}>No bids have been placed yet.</p>
                        ) : (
                            <>
                                <div className={styles.headerRow}>
                                    <span>Bidder</span>
                                    <span>Bid Price</span>
                                </div>
                                <div className={styles.addFieldsCard}>
                                    {currentItem.bids.map((bid: Bid, index: number) => (
                                        <li className={styles.listItem} key={index}>
                                            <span>{bid.bidderName}</span>
                                            <span>${bid.price.toFixed(2)}</span>
                                        </li>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <div className={styles.addFieldsCard}>
                        <h3>Add a New Bid</h3>
                        <div className={styles.inputs}>
                            <input className={ui.input} data-testid="bidder-name" id="bidder-name" placeholder="Bidder Name"></input>
                            <input className={ui.input} data-testid="bid-amount" id="bid-amount" placeholder="Bid Amount"></input>
                            <button className={ui.button} onClick={() => { recordBid() }}>Place Bid</button>
                        </div>
                    </div>
                </>
            ) : (
                <p className={styles.emptyState}>No item has been selected for bidding.</p>
            )}
        </div>
    );
}

function SoldItems({ soldItems }: { soldItems: Item[] }) {

    return (
        <div className={styles.section}>
            <div className={styles.listContainer}>
                {soldItems.length === 0 ? (
                    <p className={styles.emptyState}>No items have been sold yet.</p>
                ) : (
                    <>
                        <div className={styles.headerRow}>
                            <span>Name</span>
                            <span>Description</span>
                            <span>Initial Price</span>
                            <span>Sold Price</span>
                            <span>Buyer</span>
                        </div>
                        <div className={styles.addFieldsCard}>
                            {soldItems.map((item: Item) => (
                                <li className={styles.listItem} key={item.id}>
                                    <span>{item.name}</span>
                                    <span>{item.description}</span>
                                    <span>${item.initialPrice.toFixed(2)}</span>
                                    <span>${item.bids[0].price.toFixed(2)}</span>
                                    <span>{item.bids[0].bidderName}</span>
                                </li>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export { ToAuctionItems, CurrentAuction, SoldItems, BidPlacement };