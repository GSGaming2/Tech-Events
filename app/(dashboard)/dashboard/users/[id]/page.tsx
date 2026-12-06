const UserDetails = async ({params}:  {params: Promise<{id: string}>}) => {
    const { id } =  await params;
    return (
        <div>
            <h1>showing user details #{id}</h1>
        </div>
    )
}
export default UserDetails
export const instant = false