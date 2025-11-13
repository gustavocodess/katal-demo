type Props = {
  attributes: {
    className: string;
    "builder-id": string;
  };
};

export const forwardProps = <P extends {className?: string}, >(Component: React.ComponentType<P> ): React.ComponentType<P & Props> =>
  (_props) => {
    const { attributes, ...props } = _props;

    return <Component
      {...{...props as unknown as P,
        className: `${props.className || ""} ${attributes.className || ""}`.trim(),
        "builder-id": attributes["builder-id"],
      }}
    />;
  }
