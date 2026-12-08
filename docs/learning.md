# Learning log

| Skill | Goal: I can... | Practised in | Done |
|---|---|---|---|
| Docker | explain images, containers and volumes, and write a Compose file | PostgreSQL setup | |
| Next.js | build a page that fetches data from Django | Framework overview page | |
| scikit-learn | train and evaluate a model, and explain the metrics | Churn model | |

## Notes

### Docker

For the first time, I am using Docker in one of my projects. Since the environment can be described in files, other developers can join an evolving project without spending valuable time installing the same libraries and dependencies by hand. After pulling the code with Git, `docker compose up` builds and starts that environment, which makes it easier to join a collective endeavour.

Together with this helpful feature comes specific terminology:

- image: a kind of template, akin to a class in Python,
- container: an instance of an image (like an object); one image can start several containers, and
- volume: data kept outside the container, which survives even if the container is removed.

The Docker engine runs in the background and builds and runs the containers. It does not back up my work: that is what Git and GitHub are for.

**WSL:** Docker Desktop on my Windows machine uses the Windows Subsystem for Linux, which provides the Linux kernel for the containers. When Docker reported that WSL needed updating, I fixed it by running `wsl --update` in PowerShell as administrator.