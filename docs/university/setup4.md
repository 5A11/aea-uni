In this lesson, you will learn how to set up an environment to use and develop agents.

## System Requirements

!!! Info "System requirements"
    The AEA framework can be used on `Windows`, `Ubuntu/Debian` and `MacOS`.
    
    You need <a href="https://www.python.org/downloads/" target="_blank">Python 3.8</a> or higher on your system.

## Setup

!!! example "Step 1"
    Create a new working directory. Let's call it `my_aea_projects`. This is where you will create your agent projects. Enter `my_aea_projects`.

!!! example "Step 2"
    Add an empty directory called `packages`. This is a local registry<span style="font-size:11pt;"><sup>&#42;</sup></span> for your agents' components.

    <span style="font-size:9pt;">&#42; You will learn more about this in the next unit.</span>

??? tip "Run the following command to create the directory structure:"
    === "MacOS/Linux"
        ``` bash
        mkdir my_aea_projects/ && cd my_aea_projects/ && mkdir packages
        ```
    === "Windows"
        ``` bash
        mkdir my_aea_projects/ && cd my_aea_projects/ && mkdir packages
        ```

!!! info "You should now have the following directory structure:"
    ```bash
    my_aea_projects
    └── packages
    ```

### Virtual Environment (optional)

!!! info "Virtual environment"
    We highly recommend using a virtual environment so that your setup is isolated from the rest of your system. This prevents clashes and ensures consistency across dependencies. 

!!! info "pipenv and poetry"
    You can use any common virtual environment manager for Python. In this lesson, we will cover [`pipenv`](https://pypi.org/project/pipenv/) and [`poetry`](https://python-poetry.org/docs/#installation). If you do not have either, install one.

??? tip "To check if you have `pipenv` installed ..."
    === "MacOS/Linux"
        ``` bash
        which pipenv
        ```
    === "Windows"
        ``` bash
        which pipenv
        ```
??? tip "To check if you have `poetry` installed ..."
    === "MacOS/Linux"
        ``` bash
        which poetry
        ```
    === "Windows"
        ``` bash
        which poetry
        ```

!!! example "Step 3"
    === "pipenv"
        Create a new `pipenv` environment in the `my_aea_projects` directory and enter it:
        ``` bash
        pipenv --python 3.9 && pipenv shell
        ```
    === "poetry"
        Create a new `poetry` environment in the `my_aea_projects` directory and enter it:
        ``` bash
        poetry init -n && poetry shell
        ```

??? tip "To exit a virtual environment:"
    Press `Ctrl + D` 

## Installation

!!! example "Step 4"
    Install the AEA framework:
    === "bash"
        ``` bash
        pip install aea[all]
        ```
    === "zsh"
        ``` zsh
        pip install 'aea[all]'
        ```

## Setup author name

!!! info "Author handle"
    AEAs, and the components from which they are built, can be developed by anyone and pushed to the <a href="https://aea-registry.fetch.ai" target="_blank">AEA registry</a> for others to use. The registry is a place where complete agents or individual agent components are stored. To use the registry, you need to register an author handle.  

!!! example "Step 5"
    Set up your author name using the `init` command:
    
    ``` bash
    aea init
    ```

!!! info "Unique author handle"
    This is your unique author name in the AEA ecosystem.
    
You should see a similar output (with your details instead):

<div class="termy">
``` console
Do you have a Registry account? [y/N]: n
Create a new account on the Registry now:
Username: fetchai
Email: hello@fetch.ai
Password:
Please make sure that passwords are equal.
Confirm password:
    _     _____     _
   / \   | ____|   / \
  / _ \  |  _|    / _ \
 / ___ \ | |___  / ___ \
/_/   \_\|_____|/_/   \_\

v1.2.2

AEA configurations successfully initialized: {'author': 'fetchai'}
```
</div>

Now you are all set to use and develop agents!
