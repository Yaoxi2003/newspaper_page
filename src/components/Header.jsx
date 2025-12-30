import Menu from './UI/Menu'

export default function Header({open, toggle}) {
    const navList = ["Home", "New", "Popular", "Trending", "Categories"]

    const navigation = (
        <nav className='hidden lg:block'> 
            <ul className='flex items-center gap-10'>
                {navList.map(
                    item => <li key={item} className='nav-style'><a href='#'>{item}</a></li>
                )}
            </ul>
        </nav>
    )

    return (
      <header className='py-8 lg:py-15'>
        <div className="container-pro flex justify-between items-center">
            <picture>
                <img src="/images/logo.svg" alt="A newspaper article logo - 'W" />
            </picture>
            <Menu toggle={toggle} open={open} navList={navList} navigation={navigation} />
        </div>
      </header>
    )
}
