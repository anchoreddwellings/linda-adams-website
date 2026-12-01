# ⚓ Anchored Dwellings: Website Cheat Sheet

Hi Mom! This is your guide to updating **anchoreddwellings.com** yourself. You'll never need to write code. You just tell Claude what you want, check it, and approve it.

> [!TIP]
> **Keep this page bookmarked.** It's always here at the top of your website's GitHub page.

---

## 🔗 Your links

| What | Where |
|---|---|
| 🌐 **Your website** | [anchoreddwellings.com](https://anchoreddwellings.com) |
| 💬 **Where you make changes** | The **Claude desktop app** → **Code** tab |
| 🕵️ **Your full site, in progress** (hidden from Google; only people with this link can see it) | [anchoreddwellings.com/preview-ad7k2](https://anchoreddwellings.com/preview-ad7k2/) |
| 📦 **Your website files** (this page) | [github.com/anchoreddwellings/linda-adams-website](https://github.com/anchoreddwellings/linda-adams-website) |
| 🚀 **Your web hosting** | [app.netlify.com](https://app.netlify.com) |

---

## ✏️ How to change your website (4 steps)

### 1. Open Claude and start a session
Open the **Claude desktop app** and click the **Code** tab, then start a new session with these settings:

| Setting | Choose |
|---|---|
| **Where it runs** | ☁️ **Cloud** (not a folder on your computer) |
| **Mode** | **Auto** |
| **Repository** | **anchoreddwellings / linda-adams-website** |
| **Branch** | **main** |
| **Model** | **Opus 5.5** |

> [!TIP]
> Always pick **Cloud**. You never need to download anything to your computer.

### 2. Say what you want, in plain words
Type it like you'd text it to someone. For example:

> *"Change my phone number on the website to (207) 555-1234."*

Claude will tell you what it's going to change, then do it. It may ask a question first; just answer it.

### 3. Check the preview
When Claude finishes, it gives you a **preview link**: a private copy of your website with the change made. Nothing is live yet.

- ✅ Open it on your **computer** and your **phone**
- ✅ Make sure the change looks right and nothing else moved

Not quite right? Just tell Claude: *"Make the text a little bigger"* or *"Undo that and try again."*

### 4. Approve it
When you're happy, type:

> *"Looks good, merge it."*

Your website updates in **about a minute**. Refresh [anchoreddwellings.com](https://anchoreddwellings.com) to see it. 🎉

> [!NOTE]
> **"Merge"** is just the word for "approve and publish." Until you say it, nothing on your real website changes.

---

## 💡 Things you can ask for

**Contact info & wording**
- *"Update my email on the website to …"*
- *"Add a line under my name that says: Now booking spring consultations."*
- *"Change the tagline at the bottom to …"*

**Photos** (attach the photo in the chat with the 📎 button)
- *"Here's a new headshot. Put it on the About page."*
- *"Use this photo as the big image at the top of the home page."*

**When your full site launches**
- *"Add a new piece: Walnut Sideboard, Storage, solid walnut with brass pulls, 72 × 18 × 32 inches, price on request. Photos attached."*
- *"Mark the Bouclé Sofa as sold."*
- *"Remove the Oak Console."*
- *"Add this testimonial from Sarah M.: '…'"*

**Questions are fine too**
- *"What's on my website right now?"*
- *"How would my site look with a dark navy header? Just show me a preview, don't publish."*

---

## 🛟 If something goes wrong

| Problem | What to do |
|---|---|
| The preview looks wrong | Tell Claude what's off, or say *"Cancel that change."* Nothing went live. |
| You published something by mistake | Tell Claude: *"Undo the last change to my website."* It'll make a preview of the undo, and you approve it the same way. |
| The website looks broken and you need it fixed **right now** | Go to [app.netlify.com](https://app.netlify.com) → your project → **Deploys** → click a deploy from **before** the problem → **Publish deploy**. Your site goes back to that version instantly. ⚠️ This **pauses automatic publishing**. Once the problem is fixed, go to **Deploys** and click **Start auto publishing**, or new changes won't go live. Then text your website helper. |
| Claude seems confused or asks something technical | Say *"I'm not technical, can you explain that simply?"* If you're still unsure, text your website helper. |
| You don't see a preview link | Don't merge. Text your website helper. |

> [!IMPORTANT]
> You can't permanently break anything. Every version of your website is saved and can be brought back.

---

## ✅ Good habits

- **Always** check the preview on your phone before approving. Most visitors will see your site on a phone.
- **One change at a time** is easiest to check.
- **Big design changes** (new pages, new colors, rearranging the layout): talk to your website helper first.
- **Never** type a password into Claude or onto the website.
- Only put **business** contact info on the site. Never your home address.

---

## 🗂️ Your accounts: what each one does

| Account | What it's for | Cost |
|---|---|---|
| **Claude** | Where you ask for changes | Claude Pro, about $20/mo |
| **GitHub** | Stores your website's files and every past version | Free |
| **Netlify** | Puts your website on the internet | Free |
| **Network Solutions** | Where you own **anchoreddwellings.com** | Renews **Oct 2029**. Make sure **auto-renew** is on |
| **Google Workspace** | Your **Linda@anchoreddwellings.com** email | Your Google plan |

> [!WARNING]
> Don't change anything in **Network Solutions → DNS settings**. Those settings connect your domain to your website *and* your email. If anything there needs changing, ask your website helper.

---

<details>
<summary><b>🔧 One-time setup (your website helper will do this with you)</b></summary>

1. ✅ Accounts created: **GitHub** (*anchoreddwellings*), **Netlify** (*Linda Adams's team*), and **Claude Pro**.
2. ✅ The website files (GitHub) and the hosting (Netlify) are in **your** accounts.
3. Connect Netlify to GitHub so approved changes publish automatically: Netlify → **linda-adams-prototype** → *Project configuration → Build & deploy → Link repository* → GitHub → **linda-adams-website**. Branch `main`; publish directory `site`; leave everything else empty.
4. ✅ "Powered by Netlify" badge is off, and the site is public (no Netlify login needed).
5. ✅ Claude is connected to your GitHub. In the **Claude desktop app → Code**, start a **Cloud** session (Auto mode, **anchoreddwellings / linda-adams-website**, branch **main**, **Opus 5.5**).
6. Do a practice change together, check the preview, and merge it.

</details>

---

<p align="center"><i>Saving your time, grounding your budget, elevating your space.</i><br>Questions? Text your website helper. 💙</p>
