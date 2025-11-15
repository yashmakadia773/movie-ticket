const timeFotmate = (minutes) =>{
    const hour = Math.floor(minutes / 60);
    const  minutesReminder = minutes % 60
    return `${hour}h ${minutesReminder}m`
}
export default timeFotmate