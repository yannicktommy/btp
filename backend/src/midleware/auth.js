import {verifyToken} from "../useFull/jwt.js";

function getRequestToken(req, res) {
    const authHeader = req.headers['authorization']
    if (!authHeader || typeof authHeader !== "string") return null

    const [bearer, token, ...others] = authHeader.split(' ')

    if (others.length !== 0 || bearer.toLowerCase() !== 'bearer') return null

    return token
}

export async function authenticate(req, res, next)
{
    const token = getRequestToken(req, res)

    if (!token) return res.status(401).json('access denied')

    try {
        req.user = verifyToken(token)
        next()
    }
    catch (e) {
        return res.status(400).json('invalid token')
    }
}


export function isGranted (roles = [])
{
    return (req, res, next) => {
        const userRoles = req.user.roles

        const granted = userRoles.find(role => roles.find(r => r === role))

        if (!granted) return res.status(401).json('access denied')

        next()
    }
}

export function isGrantedAccess(roles)
{
    return (req, res, next) => {

        const token = getRequestToken(req, res)

        if (!token) return res.status(401).json('access denied')

        try {
            req.user = verifyToken(token)
        }
        catch (e) {
            return res.status(400).json('invalid token')
        }
        
        const userRoles = JSON.parse(req.user.roles)

        console.log(userRoles, 'asdasjldasdajsdlajsdasldjasld')

        const granted = userRoles.find(role => roles.find(r => r === role))

        if (!granted) return res.status(401).json('access denied')

        else next()
    }
}