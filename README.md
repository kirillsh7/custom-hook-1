# useFetch Hook

Кастомный React Hook для выполнения HTTP-запросов с состоянием загрузки и обработкой ошибок.

## Установка и использование

```javascript
import { useFetch } from './useFetch'

function Demo() {

  const {
    data,
    isLoading,
    error,
    refetch
  } = useFetch('https://jsonplaceholder.typicode.com/posts')

  return (
    <div>
      <div>
        <button onClick={() => refetch({
          params: {
            _limit: 3
          }
        })}>
          Перезапросить
        </button>
      </div>
      {isLoading && 'Загрузка...'}
      {error && 'Произошла ошибка'}
      {data && !isLoading && data.map(item => <div key={item.id}>{item.title}</div>)}
    </div>
  )
}