/*
Создайте функцию mock, которая принимает на вход аргумент number (количество миллисекунд) и возвращает Promise,
который завершится через заданное количество миллисекунд со значением, переданным в аргумент.
*/
export function mock(ms: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(ms), ms);
    });
}

/*
Перепишите функцию getData так, чтобы она выполнялась быстрее.
*/
export function getData(): Promise<number[]> {
    // Promise.all запускает все промисы параллельно.
    // Вместо последовательного выполнения (100 + 200 + 300 = 600 мс),
    // общее время выполнения составит время самого долгого промиса (300 мс).
    return Promise.all([mock(100), mock(200), mock(300)]);
}

/*
Исправьте функцию catchException так, чтобы блок try/catch обрабатывал
завершенный с ошибкой Promise и возвращал текст ошибки.
*/
export async function catchException(): Promise<string | undefined> {
    try {
        // Добавлен await, чтобы дождаться отклонения промиса и передать ошибку в блок catch
        await Promise.reject(new Error('my error'));
    } catch (err) {
        // Добавлена типизация (err as Error), чтобы TypeScript корректно распознавал свойство message
        return (err as Error).message;
    }
}
