# Git Authentication Setup for pragyaKiran03

## Issue Fixed
✅ Removed cached credentials for Harshit-Arya-07
✅ Updated remote URL to use pragyaKiran03 account

## Next Steps: Create Personal Access Token (PAT)

Since GitHub no longer accepts passwords, you need to create a Personal Access Token:

### Step 1: Create Personal Access Token on GitHub

1. Go to GitHub: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `Calendar-Generator-Project`
4. Select scopes:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (if you use GitHub Actions)
5. Click **"Generate token"**
6. **IMPORTANT**: Copy the token immediately (you won't see it again!)

### Step 2: Use Token When Pushing

When you run `git push`, you'll be prompted for credentials:
- **Username**: `pragyaKiran03`
- **Password**: Paste your Personal Access Token (not your GitHub password)

### Alternative: Store Token in Git Credential Manager

You can also store the token so you don't have to enter it every time:

```powershell
# This will prompt for username and password (use PAT as password)
git push -u origin main
```

The credentials will be saved in Windows Credential Manager.

### Option 3: Use SSH Instead (Recommended for Long-term)

If you prefer SSH (more secure, no token needed):

1. **Generate SSH Key** (if you don't have one):
   ```powershell
   ssh-keygen -t ed25519 -C "Pragyakiran198@gmail.com"
   ```

2. **Add SSH Key to GitHub**:
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to: https://github.com/settings/keys
   - Click "New SSH key"
   - Paste your public key

3. **Update Remote URL to SSH**:
   ```powershell
   git remote set-url origin git@github.com:pragyaKiran03/Calendar-Generator.git
   ```

4. **Test Connection**:
   ```powershell
   ssh -T git@github.com
   ```

## Current Configuration

- **Remote URL**: `https://pragyaKiran03@github.com/pragyaKiran03/Calendar-Generator.git`
- **Git User**: `Pragya Kiran`
- **Git Email**: `Pragyakiran198@gmail.com`

## Try Pushing Now

```powershell
git push -u origin main
```

When prompted:
- Username: `pragyaKiran03`
- Password: Your Personal Access Token

