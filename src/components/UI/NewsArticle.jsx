export default function NewsArticle() {

    const newList = [
        {title: 'Hydrogen VS Electric Cars', text: 'Will hydrogen-fueled cars ever catch up to EVs?'},
        {title: 'The Downsides of AI Artistry', text: 'What are the possible adverse effects of on-demand AI image generation?'},
        {title: 'Is VC Funding Drying Up?', text: 'Private funding by VC firms is down 50% YOY. We take a look at what that means.'},

    ]
    const news = newList.map(
        (item, index) => <div key={index} className={`${index !== newList.length-1 ? 'border-b-2' : ''} border-navy600`}>
            <h3 className="mt-6 mb-2">{item.title}</h3>
            <p className="mb-6">{item.text}</p>
        </div>
    )

    return (
        <article className="p-3 sm:py-8 sm:px-12 lg:p-4 bg-navy950 mt-12 lg:mt-0 lg:w-1/3 lg:flex lg:flex-col lg:justify-between">
            <h2>New</h2>
            {news}
        </article>
    )
}