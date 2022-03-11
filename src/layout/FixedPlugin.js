// @glow
import { type Node, Fragment, useState } from "react";
import { Button, Dropdown, DropdownToggle, Badge } from "reactstrap";

import Theme, { Mode } from "layout/Theme";
import Color, { toBootstrapColor } from "layout/Color";

import cx from "classnames";
import styles from "layout/FixedPlugin.scss";

type FixedPluginProps = {
    color: Color,
    changeColor: Color => void,
    sidebarOpened: boolean,
};

const FixedPlugin = ({
    color,
    changeColor,
    sidebarOpened,
}: FixedPluginProps): Node => {
    const [dropDownIsOpen, setdropDownIsOpen] = useState(false);
    const handleClick = () => {
        setdropDownIsOpen(!dropDownIsOpen);
    };

    const badges = Array.from(Color.members(), c => (
        <Fragment key={c}>
            <Badge
                color={toBootstrapColor(c)}
                className={cx({ active: color === c })}
                onClick={() => changeColor(c)}
            />{" "}
        </Fragment>
    ));

    return (
        <div
            className={cx("fixed-plugin", styles.fixedplugin, {
                [styles.navopen]: sidebarOpened,
            })}
        >
            <Dropdown isOpen={dropDownIsOpen} toggle={handleClick}>
                <DropdownToggle tag="div">
                    <i className="fa fa-cog fa-2x" />
                </DropdownToggle>
                <ul className={cx("dropdown-menu", "show", styles.show)}>
                    <li className={styles.headerTitle}>SIDEBAR BACKGROUND</li>
                    <li className={styles.adjustmentsLine}>
                        <div className={cx(styles.badgeColors, "text-center")}>
                            {badges}
                        </div>
                    </li>
                    <li
                        className={cx(
                            styles.adjustmentsLine,
                            "text-center",
                            "color-change"
                        )}
                    >
                        <Theme.Consumer>
                            {({ changeMode }) => (
                                <>
                                    <span className={styles.colorLabel}>
                                        LIGHT MODE
                                    </span>{" "}
                                    <Badge
                                        className={cx(
                                            styles.lightBadge,
                                            "mr-2"
                                        )}
                                        onClick={() => changeMode(Mode.Light)}
                                    />{" "}
                                    <Badge
                                        className={cx(styles.darkBadge, "mr-2")}
                                        onClick={() => changeMode(Mode.Dark)}
                                    />{" "}
                                    <span className={styles.colorLabel}>
                                        DARK MODE
                                    </span>{" "}
                                </>
                            )}
                        </Theme.Consumer>
                    </li>
                    <li className={styles.buttonContainer}>
                        <Button
                            href="https://www.creative-tim.com/product/black-dashboard-react"
                            color="primary"
                            block
                            className="btn-round"
                        >
                            Download Now
                        </Button>
                        <Button
                            color="default"
                            block
                            className="btn-round"
                            outline
                            href="https://demos.creative-tim.com/black-dashboard-react/#/documentation/tutorial"
                        >
                            Documentation
                        </Button>
                    </li>
                </ul>
            </Dropdown>
        </div>
    );
};

export default FixedPlugin;
