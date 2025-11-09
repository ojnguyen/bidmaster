'use client';
import React from "react";
import { Model, Item, Bid } from "../model";
import WelcomeScreen from "./welcomeScreen";
import styles from "./page.module.css";
import ui from "./ui.module.css";
import { CurrentAuction, SoldItems, ToAuctionItems, BidPlacement } from "./boundary";

// BOUNDARY OBJECT
export default function Home() {
  const [model, setModel] = React.useState(new Model());
  const [redraw, forceRedraw] = React.useState(0);

  // Function to trigger a re-render
  function updateDisplay() {
    forceRedraw(redraw + 1);
  }

  // Function to play the app
  function playBidMasterApp() {
    model.itemsToAuction = [];
    model.currentItem = null;
    model.appStatus = 2;
    model.totalProfit = 0;
    model.soldItems = [];
    updateDisplay();
  }

  // Function to start the auction
  function startAuction() {
    if (model.itemsToAuction.length === 0) {
      alert("Cannot start auction with no items to auction.");
      return;
    }

    model.appStatus = 3;
    updateDisplay();
  }

  // Function to end the auction
  function endAuction() {
    if (model.appStatus !== 3) {
      alert("Auction is not currently active.");
      return;
    } else if (model.itemsToAuction.length > 0 || model.currentItem !== null) {
      alert("Cannot end auction while items are still being auctioned or are waiting to be auctioned.");
      return;
    }
    model.appStatus = 4;
    updateDisplay();
  }

  // Function to add a new item to the auction list
  function addItem() {
    const itemNameInput = document.getElementById("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = document.getElementById("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = document.getElementById("new-item-initial-price") as HTMLInputElement;

    if (itemNameInput.value.trim() === "" || itemDescriptionInput.value.trim() === "" || itemInitialPriceInput.value.trim() === "") {
      alert("Please fill in all fields to add a new item.");
      return;
    } else if (isNaN(parseFloat(itemInitialPriceInput.value))) {
      alert("Please enter a valid number for the initial price.");
      return;
    }

    const itemName = itemNameInput.value;
    const itemDescription = itemDescriptionInput.value;
    const itemInitialPrice = parseFloat(itemInitialPriceInput.value);
    const newItem = new Item(itemName, itemDescription, itemInitialPrice);

    model.itemsToAuction.push(newItem);

    itemNameInput.value = "";
    itemDescriptionInput.value = "";
    itemInitialPriceInput.value = "";

    updateDisplay();
  }

  // Function to sell the current item
  function sellItem() {
    if (model.appStatus !== 3) {
      alert("Auction is not currently active.");
      return;
    } else if (model.currentItem === null || model.currentItem.bids.length === 0) {
      alert("Cannot sell the current item. Make sure there is a current item with at least one bid.");
      return;
    }

    model.totalProfit += (model.currentItem.bids[0].price - model.currentItem.initialPrice);
    model.soldItems.push(model.currentItem);
    model.currentItem = null;

    updateDisplay();
  }

  // Function to move an item to current auction
  function auctionNextItem() {
    if (model.appStatus !== 3) {
      alert("Auction is not currently active.");
      return;
    } else if (model.itemsToAuction.length === 0) {
      alert("No more items to auction.");
      return;
    } else if (model.currentItem !== null) {
      alert("An item is already being auctioned. Please sell it before auctioning the next item.");
      return;
    }

    model.currentItem = model.itemsToAuction[0];
    model.itemsToAuction = model.itemsToAuction.slice(1);
    updateDisplay();
  }

  // Function to record a bid on the current item
  function recordBid() {
    const bidderNameInput = document.getElementById("bidder-name") as HTMLInputElement;
    const bidAmountInput = document.getElementById("bid-amount") as HTMLInputElement;

    if (bidderNameInput.value.trim() === "" || bidAmountInput.value.trim() === "") {
      alert("Please fill in all fields to place a bid.");
      return;
    } else if (isNaN(parseFloat(bidAmountInput.value))) {
      alert("Please enter a valid number for the bid amount.");
      return;
    } else if (model.currentItem !== null && (parseFloat(bidAmountInput.value) < model.currentItem.initialPrice || (model.currentItem.bids.length > 0 && parseFloat(bidAmountInput.value) <= model.currentItem.bids[0].price))) {
      alert("Bid amount cannot be less than the initial price or less than the current highest bid.");
      return;
    }

    const bidderName = bidderNameInput.value;
    const bidAmount = parseFloat(bidAmountInput.value);

    if (model.currentItem && bidAmount >= model.currentItem.initialPrice && (model.currentItem.bids.length === 0 || bidAmount > model.currentItem.bids[0].price)) {
      const newBid = new Bid(bidderName, bidAmount);
      model.currentItem.bids.unshift(newBid);

      bidderNameInput.value = "";
      bidAmountInput.value = "";

      updateDisplay();
    }
  }

  // appStatus is true AND auctionStatus is true: show full app
  // appStatus is true AND auctionStatus is false: show app but auction not started
  // appStatus is false AND auctionStatus is false: show play button only

  return (
    <div>
      {model.appStatus === 1 ? (
        <div>
          <WelcomeScreen onStart={playBidMasterApp} />
        </div>
      ) : model.appStatus === 2 || model.appStatus === 3 ? (
        <div className={styles.page}>
          <main className={styles.main}>
            <h1>ITEMS TO BE AUCTIONED</h1>
            <ToAuctionItems
              appStatus={model.appStatus}
              itemsToAuction={model.itemsToAuction}
              addItem={addItem}
            />
            {model.appStatus === 2 ? (<button className={ui.button} onClick={startAuction}>Start Auction</button>) : null}
            <h1>CURRENT AUCTION</h1>
            <CurrentAuction
              currentItem={model.currentItem}
              sellItem={sellItem}
              auctionNextItem={auctionNextItem}
            />
            <h2>BIDDERS</h2>
            <BidPlacement
              currentItem={model.currentItem}
              recordBid={recordBid}
            />
            <h1>SOLD ITEMS</h1>
            <SoldItems soldItems={model.soldItems} />
            <h2>Total Profit: ${model.totalProfit.toFixed(2)}</h2>
            <button className={ui.button} onClick={endAuction}>End Auction</button>
          </main>
        </div>
      ) : model.appStatus === 4 ? (
        <div className={styles.page}>
          <main className={styles.main}>
            <h1>Auction Finished</h1>
            <h2>Total Profit: ${model.totalProfit.toFixed(2)}</h2>
            <button className={`${ui.button} ${ui.playButton}`} onClick={playBidMasterApp}>Start New Auction</button>
          </main>
        </div>
      ) : null}
    </div>
  );
}