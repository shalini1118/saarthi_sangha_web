

import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
     id:"2345",
      email: "joe@gmail.com",
      time: "10:00 AM", 
      phone: "1234567890",
      meetingLink: "https://example.com/meeting/12345",
      name: "Joe Doe",
      date: "2023-10-01T10:00:00Z", //

    },
    // ...
  ]
}

export default async function Bookings() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}