import { expect, test, vi } from 'vitest';
import Home from './page';
import { screen, render, fireEvent } from '@testing-library/react';

// ---------- RENDERING START STUFF ----------
test('Home Component Renders and Play Button Works', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    expect(playAuctionButton).toBeDefined();
    fireEvent.click(playAuctionButton);
    expect(screen.getByText("ITEMS TO BE AUCTIONED")).toBeDefined();
});

// ---------- ADD ITEM ----------
test('Add Item Functionality', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);

    const addItemButton = getByText("Add Item");
    const itemNameInput = screen.getByTestId("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = screen.getByTestId("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = screen.getByTestId("new-item-initial-price") as HTMLInputElement;

    itemNameInput.value = "Painting";
    itemDescriptionInput.value = "A beautiful landscape painting.";
    itemInitialPriceInput.value = "200";
    fireEvent.click(addItemButton);

    expect(screen.getByText("Painting")).toBeDefined();
    expect(screen.getByText("A beautiful landscape painting.")).toBeDefined();
    expect(screen.getByText("$200.00")).toBeDefined();
});

// ---------- START AUCTION (NO ITEMS) ----------
test('Start Auction Button Disabled When No Items', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);

    const startAuctionButton = getByText("Start Auction");
    fireEvent.click(startAuctionButton);
    expect(screen.getByText("Start Auction")).toBeDefined();
});

// ---------- END AUCTION BEFORE START ----------
test('End Auction Button Only Works After Auction Started', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);

    const endAuctionButton = getByText("End Auction");
    fireEvent.click(endAuctionButton);
    expect(screen.getByText("Start Auction")).toBeDefined();
});

// ---------- START AUCTION (WITH ITEMS) ----------
test('Start Auction Button Works When Items Present', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);

    const addItemButton = getByText("Add Item");
    const itemNameInput = screen.getByTestId("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = screen.getByTestId("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = screen.getByTestId("new-item-initial-price") as HTMLInputElement;

    itemNameInput.value = "Painting";
    itemDescriptionInput.value = "A beautiful landscape painting.";
    itemInitialPriceInput.value = "200";
    fireEvent.click(addItemButton);

    const startAuctionButton = getByText("Start Auction");
    fireEvent.click(startAuctionButton);
    expect(screen.getByText("Painting")).toBeDefined();
    expect(screen.getByText("A beautiful landscape painting.")).toBeDefined();
    expect(screen.getByText("$200.00")).toBeDefined();
});

// ---------- AUCTION NEXT ITEM ----------
test('Auction next item works correctly', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);
    const addItemButton = getByText("Add Item");

    const itemNameInput = screen.getByTestId("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = screen.getByTestId("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = screen.getByTestId("new-item-initial-price") as HTMLInputElement;

    itemNameInput.value = "Painting";
    itemDescriptionInput.value = "A beautiful landscape painting.";
    itemInitialPriceInput.value = "200";
    fireEvent.click(addItemButton);
    expect(screen.getByText("Painting")).toBeDefined();
    expect(screen.getByText("A beautiful landscape painting.")).toBeDefined();
    expect(screen.getByText("$200.00")).toBeDefined();

    const startAuctionButton = getByText("Start Auction");
    fireEvent.click(startAuctionButton);

    expect(screen.getByText("No items are currently being auctioned.")).toBeDefined();
    const auctionNextItemButton = getByText("Auction Next Item");
    fireEvent.click(auctionNextItemButton);
    expect(screen.queryByText("No items are currently being auctioned.")).toBeNull();
});

// ---------- PLACE BID + SELL + RESTART ----------
test('Place bid and sell item works correctly, along with restarting app', () => {
    const { getByText } = render(<Home />);
    const playAuctionButton = getByText("Play");
    fireEvent.click(playAuctionButton);
    const addItemButton = getByText("Add Item");
    const itemNameInput = screen.getByTestId("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = screen.getByTestId("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = screen.getByTestId("new-item-initial-price") as HTMLInputElement;
    itemNameInput.value = "Painting";
    itemDescriptionInput.value = "A beautiful landscape painting.";
    itemInitialPriceInput.value = "200";
    fireEvent.click(addItemButton);
    const startAuctionButton = getByText("Start Auction");
    fireEvent.click(startAuctionButton);
    const auctionNextItemButton = getByText("Auction Next Item");
    fireEvent.click(auctionNextItemButton);

    expect(screen.getByText("No items have been sold yet.")).toBeDefined();
    const sellItemButton = getByText("Sell Item");
    fireEvent.click(sellItemButton);
    expect(screen.getByText("No items have been sold yet.")).toBeDefined();

    const recordBidButton = getByText("Place Bid");
    const bidderNameInput = screen.getByTestId("bidder-name") as HTMLInputElement;
    const bidAmountInput = screen.getByTestId("bid-amount") as HTMLInputElement;
    bidderNameInput.value = "Alice";
    bidAmountInput.value = "250";
    fireEvent.click(recordBidButton);
    expect(screen.getByText("Alice")).toBeDefined();
    expect(screen.getByText("$250.00")).toBeDefined();

    fireEvent.click(sellItemButton);
    expect(screen.queryByText("No items have been sold yet.")).toBeNull();
    expect(screen.getByText("Painting")).toBeDefined();
    expect(screen.getByText("A beautiful landscape painting.")).toBeDefined();
    expect(screen.getByText("$200.00")).toBeDefined();
    expect(screen.getByText("$250.00")).toBeDefined();
    expect(screen.getByText("Alice")).toBeDefined();
    expect(screen.getByText("No items are currently being auctioned.")).toBeDefined();
    expect(screen.getByText("Total Profit: $50.00")).toBeDefined();

    const endAuctionButton = getByText("End Auction");
    fireEvent.click(endAuctionButton)
    expect(screen.getByText("Start New Auction")).toBeDefined();

    const startNewAuctionButton = getByText("Start New Auction");
    fireEvent.click(startNewAuctionButton)
    expect(screen.getByText("Start Auction")).toBeDefined();
});

// ---------- INVALID INPUTS ----------
test('Invalid add item inputs show alert', () => {
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Play"));
    const addItemButton = getByText("Add Item");

    // Mock alert
    window.alert = vi.fn();

    const itemNameInput = screen.getByTestId("new-item-name") as HTMLInputElement;
    const itemDescriptionInput = screen.getByTestId("new-item-description") as HTMLInputElement;
    const itemInitialPriceInput = screen.getByTestId("new-item-initial-price") as HTMLInputElement;

    itemNameInput.value = "";
    itemDescriptionInput.value = "";
    itemInitialPriceInput.value = "";
    fireEvent.click(addItemButton);

    expect(window.alert).toHaveBeenCalledWith("Please fill in all fields to add a new item.");
});

// ---------- INVALID BID PRICE (TOO LOW) ----------

test('Bid lower than initial price triggers alert', () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Play"));
    window.alert = vi.fn();

    const addItemButton = screen.getByText("Add Item");
    const name = screen.getByTestId("new-item-name") as HTMLInputElement;
    const desc = screen.getByTestId("new-item-description") as HTMLInputElement;
    const price = screen.getByTestId("new-item-initial-price") as HTMLInputElement;
    name.value = "Chair"; desc.value = "Wooden chair"; price.value = "200";
    fireEvent.click(addItemButton);
    fireEvent.click(screen.getByText("Start Auction"));
    fireEvent.click(screen.getByText("Auction Next Item"));

    const recordBidButton = screen.getByText("Place Bid");
    const bidder = screen.getByTestId("bidder-name") as HTMLInputElement;
    const amount = screen.getByTestId("bid-amount") as HTMLInputElement;

    bidder.value = "Eve"; amount.value = "150"; // too low
    fireEvent.click(recordBidButton);
    expect(window.alert).toHaveBeenCalledWith(
        "Bid amount cannot be less than the initial price or less than the current highest bid."
    );
});

// ---------- INVALID SELL AUCTION (ITEMS REMAIN) ----------

test('Cannot end auction while items remain', () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Play"));
    window.alert = vi.fn();

    const addItemButton = screen.getByText("Add Item");
    const name = screen.getByTestId("new-item-name") as HTMLInputElement;
    const desc = screen.getByTestId("new-item-description") as HTMLInputElement;
    const price = screen.getByTestId("new-item-initial-price") as HTMLInputElement;
    name.value = "Laptop"; desc.value = "Gaming"; price.value = "500";
    fireEvent.click(addItemButton);
    fireEvent.click(screen.getByText("Start Auction"));

    const endAuctionButton = screen.getByText("End Auction");
    fireEvent.click(endAuctionButton);
    expect(window.alert).toHaveBeenCalledWith(
        "Cannot end auction while items are still being auctioned or are waiting to be auctioned."
    );
});

// ---------- INVALID SELL ITEM (NO BIDS) ----------

test('Sell item with no bids triggers alert', () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Play"));
    window.alert = vi.fn();

    const addItemButton = screen.getByText("Add Item");
    const name = screen.getByTestId("new-item-name") as HTMLInputElement;
    const desc = screen.getByTestId("new-item-description") as HTMLInputElement;
    const price = screen.getByTestId("new-item-initial-price") as HTMLInputElement;
    name.value = "Table"; desc.value = "Wood"; price.value = "100";
    fireEvent.click(addItemButton);
    fireEvent.click(screen.getByText("Start Auction"));
    fireEvent.click(screen.getByText("Auction Next Item"));

    fireEvent.click(screen.getByText("Sell Item"));
    expect(window.alert).toHaveBeenCalledWith(
        "Cannot sell the current item. Make sure there is a current item with at least one bid."
    );
});

// ---------- INVALID BID PRICE ----------
test('Add Item with invalid price triggers alert', () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Play"));
    window.alert = vi.fn();

    const addItemButton = screen.getByText("Add Item");
    const name = screen.getByTestId("new-item-name") as HTMLInputElement;
    const desc = screen.getByTestId("new-item-description") as HTMLInputElement;
    const price = screen.getByTestId("new-item-initial-price") as HTMLInputElement;

    name.value = "Lamp";
    desc.value = "Glass lamp";
    price.value = "abc"; // invalid number
    fireEvent.click(addItemButton);

    expect(window.alert).toHaveBeenCalledWith("Please enter a valid number for the initial price.");
});

// ---------- INVALID RECORD BID ----------
test('Invalid bid inputs trigger alerts', () => {
    render(<Home />);
    fireEvent.click(screen.getByText("Play"));
    window.alert = vi.fn();

    // Add an item and start auction
    const addItemButton = screen.getByText("Add Item");
    const name = screen.getByTestId("new-item-name") as HTMLInputElement;
    const desc = screen.getByTestId("new-item-description") as HTMLInputElement;
    const price = screen.getByTestId("new-item-initial-price") as HTMLInputElement;
    name.value = "Phone"; desc.value = "iPhone"; price.value = "100";
    fireEvent.click(addItemButton);
    fireEvent.click(screen.getByText("Start Auction"));
    fireEvent.click(screen.getByText("Auction Next Item"));

    const recordBidButton = screen.getByText("Place Bid");
    const bidder = screen.getByTestId("bidder-name") as HTMLInputElement;
    const amount = screen.getByTestId("bid-amount") as HTMLInputElement;

    // Empty fields
    bidder.value = ""; amount.value = "";
    fireEvent.click(recordBidButton);
    expect(window.alert).toHaveBeenCalledWith("Please fill in all fields to place a bid.");

    // Invalid number
    bidder.value = "John"; amount.value = "abc";
    fireEvent.click(recordBidButton);
    expect(window.alert).toHaveBeenCalledWith("Please enter a valid number for the bid amount.");
});