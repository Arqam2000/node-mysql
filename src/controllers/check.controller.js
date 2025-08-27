const checkRoute = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Server is running successfully at check route..."
    })
}

export {
    checkRoute
}