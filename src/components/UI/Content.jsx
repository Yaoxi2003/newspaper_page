export default function Content() {
    return (
        <div className="flex flex-col items-start gap-10 lg:w-2/3">
            <picture>
                <source media="(min-width: 640px)" srcSet="/images/image-web-3-desktop.jpg" />
                <img src="/images/image-web-3-mobile.jpg" alt="A bricks background" />
            </picture>
            <div className="flex flex-col gap-7 lg:flex-row lg:justify-between lg:items-end">
                <h1>The Bright Future of Web 3.0?</h1>
                <div>
                    <p className="mb-7 lg:max-w-[60ch]">We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?</p>
                    <button className="primary-btn" aria-label='read more about the articles'>read more</button>
                </div>
            </div>
        </div>
    )
}


