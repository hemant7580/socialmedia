// export const protect = async (req, res, next) => {
//     try {
//         const {userId} = await req.auth();
//         if(!userId){
//             return res.json({success: false, message: "not authenticated"})
//         }
//         next()
//     } catch (error) {
//         res.json({success: false, message: error.message})
//     }
// }


export const protect = async (req, res, next) => {
    try {
        console.log("AUTH HEADER:",
            req.headers.authorization ? "PRESENT" : "MISSING"
        );

        const auth = await req.auth();

        console.log("CLERK USER ID:", auth?.userId);

        if (!auth?.userId) {
            return res.json({
                success: false,
                message: "not authenticated"
            });
        }

        next();

    } catch (error) {
        console.log("AUTH ERROR:", error);

        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};