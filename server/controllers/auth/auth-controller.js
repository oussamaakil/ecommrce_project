require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../../models/User");

// register
const userRegister = async (req, res) => {
  const { userName, email, password } = req.body;

  const user = await UserModel.findOne({ email });
  if (user) return res.status(400).json({ message: "account already exist" });
  else {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = new UserModel({
      userName,
      email,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(200).json({
      success: true,
      message: "user created",
    });
  }
};


// login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "user doesn't exist" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "email ou password incorrect" });
    }

    const token = jwt.sign({ id: user._id, role: user.role, email: user.email, userName : user.userName }, process.env.SECRET, {
      expiresIn: "1d",
    });

    return res.cookie('token', token, {
      httpOnly: true,
      // For development (http://localhost), you might keep secure: false initially. 
      secure: false, // Change to true for production with HTTPS
      sameSite: 'Lax' // Or 'None' if 'Lax' doesn't work, but remember 'None' requires secure: true
    }).status(200).json({
      success: true,
      message: "Login successful",
      token, // Consider if you truly need to send the token back in the response body if it's in a cookie
      user: {
        id: user._id,
        email: user.email,
        userName: user.userName,
        role: user.role
      },
    });
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue",
    });
  }
};

// logout
const userLogout = (req, res) => {
  res.clearCookie('token').json({
    success: true,
    message: 'logged out'
  })

}

//midlewear
const authMiddelware = (req, res, next) => {
  const token = req.cookies.token
  if(!token) return res.status(401).json({
    success: false ,
    message :'Unauthorized user'
  })
  try {
     const decoded = jwt.verify(token, process.env.SECRET)
     req.user = decoded
     next()
  } catch (err) {
   res.status(401).json({
    success: false ,
    message :'Unauthorized user'
  })
}}

module.exports = {
  userRegister,
  userLogin,
  userLogout,
  authMiddelware
};
