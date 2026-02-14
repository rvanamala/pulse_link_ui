export default function mapApiError(err){
  if(!err || !err.response) return 'Network error'
  const data = err.response.data
  // common shapes: { message }, { errors: {field: msg} }, { errors: [msg] }
  if(typeof data === 'string') return data
  if(data.message) return data.message
  if(data.errors){
    if(Array.isArray(data.errors)) return data.errors.join('; ')
    if(typeof data.errors === 'object'){
      // object with field keys
      try{
        return Object.values(data.errors).flat().join('; ')
      }catch(e){
        return JSON.stringify(data.errors)
      }
    }
  }
  return 'An error occurred'
}
