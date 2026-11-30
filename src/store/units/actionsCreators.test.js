import {initUnitsAC} from './actionsCreators';
import store from '../store';

// Ответы SWAPI здесь подменены: тесты не обращаются к сети.
afterEach(() => {
    delete global.fetch;
    jest.restoreAllMocks();
});

test('запрашивает нужную страницу и сохраняет ответ', async () => {
    const payload = {count: 1, results: [{name: 'Luke Skywalker'}]};
    global.fetch = jest.fn().mockResolvedValue({ok: true, json: async () => payload});

    await store.dispatch(initUnitsAC(3));

    expect(global.fetch).toHaveBeenCalledWith('https://swapi.dev/api/people/?page=3');
    expect(store.getState()).toEqual({units: payload, loader: false});
});

test('при ошибочном ответе сохраняет признак ошибки и выключает загрузку', async () => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    global.fetch = jest.fn().mockResolvedValue({ok: false, status: 500, json: async () => ({})});

    await store.dispatch(initUnitsAC(1));

    expect(store.getState()).toEqual({units: {error: true}, loader: false});
});
