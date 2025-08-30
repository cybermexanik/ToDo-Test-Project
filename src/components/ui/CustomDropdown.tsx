import './CustomDropdown.css'
import React, {useMemo, useState} from 'react';
import DownArrow from '../../assets/icons/DownArrow.svg'
import {Task} from "../../types/Task";
import {Filter} from "../../types/Filter";


const CustomDropdown = () => {
    const [tasks, setTasks] = useState<Task[]>(
        [
            { id: 1, text: 'Тестовое задание', completed: false },
            { id: 2, text: 'Прекрасный код', completed: true },
            { id: 3, text: 'Покрытие тестами', completed: false },
        ]
    );
    const [filter, setFilter] = useState<Filter>('all');
    const [inputVal, setInputVal] = useState('');
    const [isOpen, setIsOpen] = useState(true);


    const addTasks = () => {
        const newTasks: Task = {
            id: Date.now(),
            text: inputVal,
            completed: false
        }

        if(!inputVal.trim())
            return;

        console.log(newTasks);

        setTasks(prevTasks => [...prevTasks, newTasks]);
        setInputVal('');

    }


    const handleOpenTasks = () => {
        setIsOpen(prev => !prev);
    }


    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            if (filter === 'active') return !task.completed;
            if (filter === 'completed') return task.completed;
            return true
        })
    }, [tasks, filter]);



    const itemsLeftCounter = useMemo(() => {
        return tasks.filter(task => !task.completed).length;
    }, [tasks])


    const handleFilterChange = (newFilter: Filter) => {
        setFilter(newFilter);
    };


    return (
        <div className='custom-select-container'>
            <div className='custom-select-content'>
                <div className='custom-select-item'>
                    <img
                        onClick={handleOpenTasks}
                        className={`arrow-icon ${isOpen ? 'active' : ''}`}
                        src={DownArrow}
                        alt="arrow"
                    />
                    <input
                        className='custom-input'
                        placeholder='What needs to be done?'
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                        onKeyDown={event => event.key === 'Enter' ? addTasks() : null}
                    />
                </div>

                {isOpen && (
                    <div className='tasks-dropdown-roll'>
                        {filteredTasks.map((task) => (
                        <div className='task-items' key={task.id}>
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => {
                                    setTasks(prevTasks =>
                                        prevTasks.map(t =>
                                            t.id === task.id ? { ...t, completed: !t.completed } : t
                                        )
                                    );
                                }}
                            />
                            <span className={task.completed ? 'task-text completed' : 'task-text'}>
                                {task.text}
                            </span>
                        </div>
                        ))}
                    </div>
                )}
            </div>
            <div className='footer-btns'>
                <div className='task-counter'>
                    {itemsLeftCounter} items left
                </div>
                <div className='center-btns'>
                    <button
                        className={`btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={()=> handleFilterChange('all')}
                    >
                        All
                    </button>
                    <button
                        className={`btn ${filter === 'active' ? 'active' : ''}`}
                        onClick={()=> handleFilterChange('active')}
                    >
                        Active
                    </button>
                    <button
                        className={`btn ${filter === 'completed' ? 'active' : ''}`}
                        onClick={()=> handleFilterChange('completed')}
                    >
                        Completed
                    </button>
                </div>
                <div className='right-btns'>
                    <button
                        className='btn'
                        onClick={()=> setTasks(tasks.filter(t => !t.completed)) }
                    >
                        Clear completed
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomDropdown;