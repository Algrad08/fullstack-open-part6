const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await fetch(baseUrl)

  if(!response.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  return await response.json()
}

const createNew = async (content) => {
  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 })
  }
  
  const response = await fetch(baseUrl, options)

  if(!response.ok) {
    throw new Error('Failed to create anecdote')
  }

  return await response.json()
}

const updateLikes = async (anecdote) => {
  const idUrl = `${baseUrl}/${anecdote.id}`
  const response = await fetch(idUrl)

  if(!response.ok) {
    throw new Error('Failed to fetch anecdote')
  }

  const updatedAnecdote = {
    ...anecdote,
    votes: anecdote.votes + 1
  }

  const options = {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedAnecdote)
  }

  const updateResponse = await fetch(idUrl, options)

  if(!updateResponse.ok) {
    throw new Error('Failed to update anecdote')
  }

  return await updateResponse.json()
}

export default { getAll, createNew, updateLikes }