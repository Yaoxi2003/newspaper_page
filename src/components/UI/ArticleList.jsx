export default function ArticleList() {
    const articles = [
        {num: '01', title: 'Reviving Retro PCs', text: 'What happens when old PCs are given modern upgrades?', img: '/images/image-retro-pcs.jpg', alt: 'A old computer'},
        {num: '02', title: 'Top 10 Laptops of 2022', text: 'Our best picks for various needs and budgets.', img: '/images/image-top-laptops.jpg', alt: 'A keyboard'},
        {num: '03', title: 'The Growth of Gaming', text: 'How the pandemic has sparked fresh opportunities.', img: '/images/image-gaming-growth.jpg', alt: 'A gaming ps5'}
    ]
    const artLists = articles.map(
        (item, index) => <div key={index} className="flex gap-4">
            <img src={item.img} alt={item.alt} className="w-[100px] h-[129px] object-cover"/>
            <div>
                <h2 className="list-title">{item.num}</h2>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
            </div>
        </div>
        
    )

    return (
        <article className="my-10 lg:my-20 flex flex-col items-start gap-6 lg:flex-row lg:justify-between">
            {artLists}
        </article>
    )
}