import { useState, useRef, useEffect } from 'react'

export function useFetch(baseUrl) {

	const [data, setData] = useState(null)
	const [error, setError] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const url = useRef('')

	async function fetchData(url) {

		try {
			const response = await fetch(url)
			const data = await response.json()
			setData(data)
			setIsLoading(false)
		}
		catch (error) {
			setError(error)
			setIsLoading(false)
		}
	}
	useEffect(() => {

		fetchData(baseUrl)

	}, [baseUrl])

	function refetch({ params }) {

		url.current = baseUrl + '?'

		Object.entries(params).forEach(([key, value], index) => {
			if (index === 0) {
				url.current += `${key}=${value}`
			} else {
				url.current += `&${key}=${value}`
			}
		}
		)

		setError(null)
		setIsLoading(true)
		fetchData(url.current)
	}

	return {
		data,
		isLoading,
		error,
		refetch
	}
}

