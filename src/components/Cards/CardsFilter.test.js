import {fireEvent, render, screen} from '@testing-library/react';
import Cards from './Cards';

// Синтетические данные в формате SWAPI.
const units = [
    {name: 'Blue Hero', eye_color: 'blue', gender: 'male', url: 'https://swapi.dev/api/people/1/'},
    {name: 'Red Droid', eye_color: 'red', gender: 'n/a', url: 'https://swapi.dev/api/people/2/'},
];

const renderCards = () =>
    render(<Cards onPageChange={() => {}} activePage={1} unitsData={{count: 2}} units={units}/>);

test('фильтрует персонажей по цвету глаз и сбрасывает фильтр', () => {
    renderCards();
    const select = screen.getByRole('combobox');

    fireEvent.change(select, {target: {value: 'red'}});
    expect(screen.queryByText('Blue Hero')).not.toBeInTheDocument();
    expect(screen.getByText('Red Droid')).toBeInTheDocument();

    fireEvent.change(select, {target: {value: 'All'}});
    expect(screen.getByText('Blue Hero')).toBeInTheDocument();
});

test('окно персонажа показывает инициалы вместо внешней картинки', () => {
    renderCards();
    fireEvent.click(screen.getByText('Blue Hero'));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent('BH');
    expect(dialog.querySelector('img')).toBeNull();
});
