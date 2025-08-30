import React from "react";
import CustomDropdown from "./components/ui/CustomDropdown";
import '@testing-library/jest-dom';
import {fireEvent, render, screen} from "@testing-library/react";


describe("<CustomDropdown />", () => {
    test('Добавление задачи в выпадающий список', () => {
        render(<CustomDropdown />)
        const myInput = screen.getByPlaceholderText(/what needs to be done/i)
        fireEvent.change(myInput, {target: {value: 'Новая тестовая задача'}})
        fireEvent.keyDown(myInput, {key: 'Enter'})

        expect(screen.getByText('Новая тестовая задача')).toBeInTheDocument()
    })

    test('Фильтрация по All', () => {
        render(<CustomDropdown />)
        fireEvent.click(screen.getByText('All'))
        expect(screen.getByText('Тестовое задание')).toBeInTheDocument();
        expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
        expect(screen.getByText('Покрытие тестами')).toBeInTheDocument();
    })

    test('Фильтрация по Active', () => {
        render(<CustomDropdown />)
        fireEvent.click(screen.getByText('Active'))
        expect(screen.queryByText('Прекрасный код')).not.toBeInTheDocument()
    })

    test('Фильтрация по Completed', () => {
        render(<CustomDropdown />)
        fireEvent.click(screen.getByText('Completed'))
        expect(screen.getByText('Прекрасный код')).toBeInTheDocument()
        expect(screen.queryByText('Покрытие тестами')).not.toBeInTheDocument();
    })

    test('Очистка завершенных задач', () => {
        render(<CustomDropdown />)
        fireEvent.click(screen.getByText('Clear completed'))
        expect(screen.queryByText('Прекрасный код')).not.toBeInTheDocument();
    })

    test('Рендер всех задач из массива', () => {
        render(<CustomDropdown />)
        expect(screen.getByText('Тестовое задание')).toBeInTheDocument();
        expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
        expect(screen.getByText('Покрытие тестами')).toBeInTheDocument();
    })
})