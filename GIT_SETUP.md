# Git Repository Setup Instructions

Your project has been initialized with git and all files have been committed.

## To push to GitHub repository "Movie-Database":

### Option 1: If the repository doesn't exist yet
1. Go to GitHub and create a new repository named "Movie-Database"
2. Don't initialize it with a README (we already have one)
3. Then run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/Movie-Database.git
git branch -M main
git push -u origin main
```

### Option 2: If the repository already exists
```bash
git remote add origin https://github.com/YOUR_USERNAME/Movie-Database.git
git branch -M main
git push -u origin main
```

### Option 3: Using SSH (if you have SSH keys set up)
```bash
git remote add origin git@github.com:YOUR_USERNAME/Movie-Database.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

## If you need to update the remote URL later:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/Movie-Database.git
```

## To check your remote:
```bash
git remote -v
```

