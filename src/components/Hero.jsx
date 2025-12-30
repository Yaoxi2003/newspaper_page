import Content from './UI/Content'
import NewsArticle from './UI/NewsArticle'

export default function Hero() {
    return (
        <section>
            <div className="container-pro lg:flex lg:justify-between gap-5">
                <Content />
                <NewsArticle />
            </div>
        </section>
    )
}

