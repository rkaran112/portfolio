"use client";

import { useState } from "react";

function Table({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return <div className="sample-table"><table><thead><tr>{headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map((row,i) => <tr key={i}>{row.map((cell,j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

function Customer() {
  const [broken, setBroken] = useState(false);
  const orders = [{ id: "O1", customer: "C7", amount: 450 }, { id: "O2", customer: broken ? "" : "C7", amount: 200 }];
  const accepted = orders.filter(order => order.customer === "C7");
  return <>
    <p>CRM customer C7 · 1 support ticket</p>
    <Table headers={["Order", "Customer ID", "Amount"]} rows={orders.map(o => [o.id,o.customer || "Missing", "₹" + o.amount])}/>
    <div className="demo-options"><button onClick={() => setBroken(!broken)}>{broken ? "Restore customer ID" : "Remove ID from O2"}</button></div>
    <p role="status">C7’s profile · {accepted.length} orders · ₹{accepted.reduce((sum,o) => sum+o.amount,0)} spent · 1 ticket. {broken ? "O2 is quarantined because its customer ID is missing." : "Both orders matched the CRM record."}</p>
  </>;
}

function Nova() {
  const [arrived, setArrived] = useState(false);
  const flights = new Set(arrived ? ["N41","N82"] : ["N41"]);
  const bookings = [{id:"B01",flight:"N41",fare:1200},{id:"B02",flight:"N82",fare:900}];
  const loaded = bookings.filter(b => flights.has(b.flight));
  return <>
    <p>Bronze · 2 original bookings</p>
    <Table headers={["Booking","Flight","Silver check"]} rows={bookings.map(b => [b.id,b.flight,flights.has(b.flight) ? "Ready" : "Waiting for flight"])}/>
    <div className="demo-options"><button onClick={() => setArrived(!arrived)}>{arrived ? "Reset batch" : "Receive flight N82"}</button></div>
    <p role="status">Gold · ₹{loaded.reduce((sum,b) => sum+b.fare,0).toLocaleString("en-IN")} in sales. {loaded.length} loaded + {2-loaded.length} waiting = 2 source bookings.</p>
  </>;
}

function Tidal() {
  const [atomic, setAtomic] = useState(true);
  const [phase, setPhase] = useState(0);
  const batch = [40,60];
  const amount = batch.reduce((sum,value) => sum+value,0);
  const total = phase === 0 ? 0 : phase === 1 ? (atomic ? 0 : amount) : (atomic ? amount : amount*2);
  return <>
    <label><input type="checkbox" checked={atomic} onChange={e => { setAtomic(e.target.checked); setPhase(0); }}/> Save payments and position together</label>
    <Table headers={["Incoming payments","Saved total","Saved position"]} rows={[["₹40 + ₹60","₹"+total,phase === 2 ? 2 : 0]]}/>
    <div className="demo-options"><button onClick={() => setPhase((phase+1)%3)}>{["Crash during save","Restart and replay","Reset stream"][phase]}</button></div>
    <p role="status">{phase === 0 ? "Two payments are ready to process." : phase === 1 ? (atomic ? "The unfinished transaction rolled back. Both values stayed at zero." : "The payments were saved, but the crash happened before the position was saved.") : (atomic ? "Both payments were replayed once. The total matches the incoming ₹100." : "The stale position caused both payments to be counted twice.")}</p>
  </>;
}

function Invoice() {
  const [index,setIndex] = useState(0);
  const cases = [[1,12,14,17],[2,3,5,24],[3,4,11,12]];
  const days = cases[index];
  const names = ["Received","Booked","Approved","Paid"];
  const gaps = days.slice(1).map((day,i) => day-days[i]);
  const longest = gaps.indexOf(Math.max(...gaps));
  return <>
    <div className="demo-options">{cases.map((_,i) => <button key={i} aria-pressed={i === index} onClick={() => setIndex(i)}>Invoice {i+1}</button>)}</div>
    <Table headers={["Step","Date","Wait since last step"]} rows={days.map((day,i) => [names[i],day+" June",i ? gaps[i-1]+" days" : "—"])}/>
    <p role="status">Longest wait · {names[longest]} to {names[longest+1]} took {gaps[longest]} days.</p>
  </>;
}

function Airline() {
  const [arrival, setArrival] = useState("01:15");
  const departure = 22*60+30;
  const [hour,minute] = arrival.split(":").map(Number);
  const overnight = hour*60+minute < departure;
  const duration = hour*60+minute-departure+(overnight ? 1440 : 0);
  return <>
    <label htmlFor="arrival">Arrival time (same time zone)</label>
    <select id="arrival" value={arrival} onChange={e => setArrival(e.target.value)}><option>01:15</option><option>23:45</option><option>02:30</option></select>
    <Table headers={["Departure","Cleaned arrival","Duration"]} rows={[["4 May, 22:30",(overnight ? "5 May, " : "4 May, ")+arrival,duration+" min"]]}/>
    <p role="status">{overnight ? "Arrival is earlier on the clock, so this sample flight lands the next day." : "Both times fall on the same day."} The reporting table gets a {duration}-minute flight.</p>
  </>;
}

function Traffic() {
  const [rows, setRows] = useState([{id:1,account:"A01"}]);
  const [message,setMessage] = useState("One transaction is already in the table.");
  function send(kind: "valid" | "duplicate" | "missing") {
    if (kind === "duplicate") { setMessage("Rejected. Transaction 1 already exists, so the row count stays the same."); return; }
    const account = kind === "valid" ? "A01" : "Missing";
    setRows(previous => [...previous, {id:previous.length+1,account}]);
    setMessage(kind === "valid" ? "Inserted with a valid account." : "Inserted with a missing account. This sample source allows it, leaving a problem for a downstream quality check.");
  }
  return <>
    <div className="demo-options"><button onClick={() => send("valid")}>Valid payment</button><button onClick={() => send("duplicate")}>Repeat ID 1</button><button onClick={() => send("missing")}>Missing account</button></div>
    <Table headers={["Recent transaction","Account"]} rows={rows.slice(-3).map(r => [r.id,r.account])}/>
    <p role="status">{rows.length} rows stored. {message}</p>
  </>;
}

const panels: Record<string, React.ComponentType> = {
  customer360: Customer, "nova-air-pipeline": Nova, tidal: Tidal, "p2p-process-insights": Invoice, "asg-airlines-pipeline": Airline, "realtime-dq-etl-pipeline": Traffic,
};

export function DataDemo({slug}: {slug: string}) {
  const Panel = panels[slug];
  return <div className="data-demo"><small>Interactive sample data</small><Panel /></div>;
}
