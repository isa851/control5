import "./taskcard.scss"

const taskCard = [
    {
        id:1,
        status:"High",
        title:"№1  Купить хлеб",
        description:"купить белый хлеб 2 штуки, среднего размера, чтобы были не сгоревшие ...."
    },
    {
        id:2,
        status:"Normal",
        title:"№2  Выполнить дз",
        description:"выполнить домашнее задание четко по дедлайну и по указанному условию ...."
    },
    {
        id:3,
        status:"Middle",
        title:"№3  Сделать уборку",
        description:"помыть полы, постирать одежду, вытрить пыль ...."
    },
       {
        id:4,
        status:"Middle",
        title:"№3  Сделать уборку",
        description:"помыть полы, постирать одежду, вытрить пыль ...."
    }
]

const TaskCard = () => {
    return (
        <div className="taskCard">
            <div className="taskCard_card">
                {taskCard.map((item) => (
                    <div className="taskCard_card_item" key={item.id}>
                        <span className="taskCard_card_item_status"> <p>{item.status}</p></span>
                        <h2 className="taskCard_card_item_title">{item.title}</h2>
                        <p className="taskCard_card_item_description">{item.description}</p>
                        <div className="taskCard_card_item_buttons">
                            <button className="taskCard_card_item_buttons_open">Открыть</button>
                            <button className="taskCard_card_item_buttons_edit">Изменить</button>
                            <button className="taskCard_card_item_buttons_delete">Удалить</button>
                        </div>
                    </div>
                ))}
             </div>   
        </div>
    )
}  

export default TaskCard
