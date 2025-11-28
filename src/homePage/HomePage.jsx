import TaskCard from "./taskcard/TaskCard"
import "./homepage.scss"

const HomePage = () => {
    return (
        <div className="homepage container">
            <h1 className="homePage_tasks" >Задачи</h1>
            <div>
                <h1 className="homePage_tasksList">Список задач</h1>
                <TaskCard/>
            </div>
            <h1 className="homePage_formAdd">Форма добавления</h1>
            <form className="homePage_form">
                <input className="homePage_form_inp" type="text" placeholder="Название"/>
                <input className="homePage_form_inp" type="text" placeholder="Описание" />
                <div className="homePage_form_sating">
                    <span className="homePage_form_sating_prio">Приоритет</span>
                    <button className="homePage_form_sating_prio_norm">Normal</button>
                    <button className="homePage_form_sating_prio_middle">Middle</button>
                    <button className="homePage_form_sating_prio_high">High</button>
                </div>
                <button className="homePage_form_btn">Создать задачу</button>
            </form>
        </div>
    )
}   

export default HomePage
