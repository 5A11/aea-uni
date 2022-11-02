In this lesson, you will learn how to run agents

## Fetch your first agent

!!! example "Fetch the "my_first_aea" agent and get into the agent's project folder:"
    ``` bash
    aea fetch fetchai/my_first_aea:0.28.1
    cd my_first_aea
    ```

This agent simply echoes `Echo Behaviour: act method called.` on the display.

## Install AEA dependencies

You need to install an agent's dependencies before running it. 

!!! example "Install the agent's dependencies:"
    ``` bash
    aea install
    ```

## Create and add a private key

All AEAs need a private key to run.

!!! example "Generate and add a private key to the agent:"
    ``` bash
    aea generate-key fetchai --add-key
    ```

## Run the AEA

!!! example "Run the agent:"
    ``` bash
    aea run
    ```

You will see the "my_first_aea" running:

``` bash
    _     _____     _
   / \   | ____|   / \
  / _ \  |  _|    / _ \
 / ___ \ | |___  / ___ \
/_/   \_\|_____|/_/   \_\

v1.2.1

Starting AEA 'my_first_aea' in 'async' mode ...
info: Echo Handler: setup method called.
info: Echo Behaviour: setup method called.
info: [my_first_aea]: Start processing messages...
info: Echo Behaviour: act method called.
info: Echo Behaviour: act method called.
info: Echo Behaviour: act method called.
...
```

## Stop the AEA

!!! example "Stop the agent:"
    Press `CTRL C`

Once you stop the agent, you should see it being interrupted and teared down:

``` bash
info: Echo Behaviour: act method called.
info: Echo Behaviour: act method called.
^C my_first_aea interrupted!
my_first_aea stopping ...
info: Echo Handler: teardown method called.
info: Echo Behaviour: teardown method called.
```

## Delete the AEA

You can delete an AEA with the `delete` command from its parent directory.

!!! example "Delete the agent:"
    ``` bash
    aea delete my_first_aea
    ```
