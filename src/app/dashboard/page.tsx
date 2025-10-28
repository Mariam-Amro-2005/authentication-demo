import { auth, currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage(){
    // These methods only work server-side
    const authObj = await auth();
    const userObj = await currentUser();

    console.log({authObj, userObj});

    return (
        <h1>Dashboard</h1>
    );
}