export const isGranted = ({user,roles}) => {
    if (user && user?.roles && Array.isArray(user.roles)) {
        const userRoles = user?.roles ?? []
        const granted = userRoles.find(role => roles.find(r => r === role))

        return granted !== undefined
    }
     return false
}