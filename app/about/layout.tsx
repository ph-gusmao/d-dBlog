export default function RootLayout({ children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <h1>Layout de about</h1>
            {children}
        </>
    );
}
