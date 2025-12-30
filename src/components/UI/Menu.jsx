export default function Menu({toggle, open, navList, navigation}) {
    const sideBar = (
        <div className="absolute lg:hidden top-0 bottom-0 right-0 w-[60%] sm:w-1/3
                        p-7 flex flex-col gap-20 bg-white">

            <button onClick={toggle} className="ml-auto cursor-pointer" aria-label="open the menu bar">
                <img src="/images/icon-menu-close.svg" alt="A close menu icon" />
            </button>                

            <nav>
                <ul className="flex flex-col gap-7 text-navy950">
                    {navList.map(
                        item => <li><a href='#'>{item}</a></li>
                    )}
                </ul>
             </nav>
        </div>
    )

    return (
        <div>
            {navigation}

            <button className="lg:hidden cursor-pointer" aria-label="close the menu bar" onClick={toggle}>
                <img src="/images/icon-menu.svg" alt="A menu bar icon" />
            </button>
            {/* Sidebar */}
            {open && sideBar}
        </div>
    )
}