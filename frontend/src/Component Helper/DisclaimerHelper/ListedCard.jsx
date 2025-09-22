export default function ListedCard({ heading, para, listItems }) {
    return (
        <>
            <h2>{heading}</h2>
            <p>{para}:</p>
            <ul>
                {listItems.map((item, idx) => {
                    return(<li key={idx}>{item}</li>)
                })}
            </ul>
        </>
    )
}