export const services = [
 ["Stockbroking","Explore brokerage support for individuals and organisations participating in the Nigerian capital market."],
 ["Portfolio management","Review investment holdings and discuss portfolio objectives with a manager."],
 ["Financial advisory","Get guidance on capital raising, public offers and private placements."],
 ["Research & analysis","Explore company research and financial analysis to inform investment decisions."]
] as const;

type Entry = {date:string; description:string; amount:number; status:"Completed"|"Pending"|"In review"};
export const activity: Entry[] = [
 {date:"21 Dec 2026",description:"Deposit",amount:250000,status:"Completed"},
 {date:"18 Dec 2026",description:"Settlement",amount:85000,status:"Pending"},
 {date:"15 Dec 2026",description:"Withdrawal",amount:-50000,status:"In review"},
 {date:"11 Dec 2026",description:"Dividend credit",amount:12500,status:"Completed"},
 {date:"04 Dec 2026",description:"Withdrawal",amount:-35000,status:"Completed"}
];
export const holdings: {name:string; units:number; cost:number}[] = [
 {name:"Sample Equity A",units:3200,cost:480000},
 {name:"Sample Equity B",units:1500,cost:225000}
];
export const money = (amount:number) => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(amount);
export const available = 1250000;
export const unsettled = 85000;
export const actions = ["Deposits","Withdrawals","Transactions","Verification"];

