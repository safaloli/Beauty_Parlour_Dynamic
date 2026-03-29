import NotFound from "../../../components/errors/NotFound"

export default function ErrorPage({ code, isAdmin }: Readonly<{ code: Number, isAdmin?: boolean }>) {
    return (
        <>
            <div className={`${!isAdmin ? "bg-surface px-6 pt-32 pb-20" : ""} grow flex items-center justify-center`}>
                <div className="max-w-4xl w-full text-center">

                    <div className="relative flex gap-8 items-center">
                        {
                            (code === 404)
                                ? <NotFound isAdmin={isAdmin} />
                                : (code === 500)
                                    ? <>Server Error</>
                                    : <>Other Error</>
                        }
                    </div>
                </div>
            </div>
        </>
    )
}