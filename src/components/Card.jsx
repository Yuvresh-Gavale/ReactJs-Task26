function Card({ cards }) {
    return (
       <div className="grid grid-cols-3 justify-items-center gap-10 mt-10 px-5">
            {cards.map((card) => (
                <div
                    key={card.id}
                    className="rainbow-border w-[300px] h-[300px] overflow-hidden"
                >
                    {/* IMAGE SECTION */}
                    <div className="flex w-full h-[220px] items-center justify-center">
                        <img
                            src={card.image}
                            alt={card.country}
                            className="w-20 h-20 object-cover"
                        />
                    </div>
                    {/* TEXT SECTION */}
                    <div>
                        <h1
                            className="flex justify-center"
                            style={{ color: card.color }}
                        >
                            {card.title}
                        </h1>
                        <p
                            className="flex justify-center text-sm"
                            style={{ color: card.color }}
                        >
                            {card.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
export default Card
