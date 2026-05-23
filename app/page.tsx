import { Container, DataTable, SideBar, Title, TopBar, columns } from "@/components/shared";
import { Payment } from "@/components/shared/tables/workers/columns";

export default async function Home() {
  const data = await getData()
  return (
    <div>
      <Container className="pb-14 mt-5">
        <div className="flex gap-[20px]">
          <SideBar />
          <div className="w-[1800px] bg-white rounded p-5">
            <Title text="Справочники" size="lg" className="font-bold" />
            <TopBar />
            <DataTable columns={columns} data={data} />
          </div>
        </div>
      </Container>
    </div>
  )
}

async function getData(): Promise<Payment[]> {
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
  ]
}
