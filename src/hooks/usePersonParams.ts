import useUrlParams from 'src/hooks/useUrlParams'

// The person being consulted. Their data lives in the URL, so a link always opens the same person.
const usePersonParams = () => {
  const initialParams = new URLSearchParams(window.location.search)

  return useUrlParams({
    birthday: new Date(initialParams.get('birthday') || Date.now()).toISOString().split('T')[0],
    firstNames: decodeURIComponent(initialParams.get('firstNames') || ''),
    fatherLastNames: decodeURIComponent(initialParams.get('fatherLastNames') || ''),
    motherLastNames: decodeURIComponent(initialParams.get('motherLastNames') || ''),
  })
}

export default usePersonParams
