import {expect, test} from 'vitest';
import {Model, Item, Bid} from './model';

test('Model', () => {
    let m:Model = new Model();
    expect(m.appStatus).toBe(1);
    expect(m.totalProfit).toBe(0);
    expect(m.itemsToAuction.length).toBe(0);
    expect(m.currentItem).toBeNull();
    expect(m.soldItems.length).toBe(0);
})

test('Item', () => {
    let item:Item = new Item("Vase", "A beautiful antique vase.", 100.0);
    expect(item.name).toBe("Vase");
    expect(item.description).toBe("A beautiful antique vase.");
    expect(item.initialPrice).toBe(100.0);
});

test('Bid', () => {
    let bid:Bid = new Bid("Alice", 150.0);
    expect(bid.bidderName).toBe("Alice");
    expect(bid.price).toBe(150.0);
});