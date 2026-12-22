import { NextRequest, NextResponse } from "next/server";

type paramsType = {
  params: {
    id: number;
  };
};

export async function GET(reqeust: NextRequest, {params}: paramsType) {
  const {id} = await params;
  console.log(id);

  return NextResponse.json({
    userId:id,
    name: "Ali",
    age: 27,
  });
}
